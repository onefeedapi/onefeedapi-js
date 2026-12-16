import test from 'node:test';
import assert from 'node:assert/strict';
import {OneFeedAPI,APIError} from '../index.js';
test('single page, URL encoding and receipt',async t=>{
  let count=0;
  t.mock.method(globalThis,'fetch',async(url,options)=>{
    count++;
    assert.equal(url.href,'https://onefeedapi.com/v1/x/posts/search?query=a%26b');
    assert.equal(options.headers['X-Max-Price'],'0.04');
    assert.equal(options.headers['X-Source'],'npm-sdk');
    assert.equal(options.headers.Authorization,'Bearer fake');
    assert.equal(options.headers['Idempotency-Key'],'sample-1234');
    return Response.json({code:'upstream_failed',request_id:'abc',meta:{billing:{amount:'0.04'}}},{status:502});
  });
  const client=new OneFeedAPI('fake');
  await assert.rejects(client.call('x.posts.search',{}),/maxPrice/);
  await assert.rejects(client.call('x.posts.search',{query:'a&b'},{maxPrice:'0.04',idempotencyKey:'sample-1234'}),e=>e instanceof APIError && e.billing.amount==='0.04' && e.requestId==='abc');
  assert.equal(count,1);
});
