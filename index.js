const origin = 'https://onefeedapi.com';
export class APIError extends Error {
  constructor(status, body) {
    super('OneFeedAPI HTTP ' + status);
    this.status = status;
    this.code = body.code;
    this.requestId = body.request_id;
    this.billing = body.meta?.billing;
  }
}
export class OneFeedAPI {
  #key;
  constructor(key = process.env.ONEFEED_API_KEY) { this.#key = key; }
  async catalog() {
    const res = await fetch(origin+'/v1/catalog', { headers:{'X-Source':'npm-sdk'}, redirect:'error', signal: AbortSignal.timeout(15000) });
    const body = await res.json();
    if (!res.ok) throw new APIError(res.status,body);
    return body.data.capabilities;
  }
  async call(id, params, {maxPrice, idempotencyKey} = {}) {
    if (!this.#key) throw Error('Set ONEFEED_API_KEY');
    if (!/^[a-z][a-z0-9_]*(\.[a-z0-9_]+)+$/.test(id) || id.startsWith('admin.')) throw Error('Invalid capability');
    if (typeof maxPrice !== 'string' || !/^(0|[1-9]\d*)(\.\d{1,6})?$/.test(maxPrice) || Number(maxPrice)<=0) throw Error('Set a positive maxPrice in USD');
    const url = new URL('/v1/'+id.replaceAll('.','/'),origin);
    for(const [key,value] of Object.entries(params)) {
      if (!['string','number','boolean'].includes(typeof value) || /^(api_key|authorization|token|key)$/i.test(key)) throw Error('Use scalar public parameters only');
      url.searchParams.set(key,String(value));
    }
    const headers = {"X-Source":"npm-sdk",Authorization:'Bearer '+this.#key,'X-Max-Price':maxPrice};
    if(idempotencyKey) headers['Idempotency-Key']=idempotencyKey;
    const res = await fetch(url,{headers,redirect:'error',signal:AbortSignal.timeout(150000)});
    const body = await res.json();
    if(!res.ok) throw new APIError(res.status,body);
    return body;
  }
}
