export class APIError extends Error {
  status:number; code?:string; requestId?:string; billing?:unknown;
}
export class OneFeedAPI {
  constructor(key?:string);
  catalog():Promise<Array<{id:string;path:string;title:string;request_schema:unknown[]}>>;
  call(id:string,params:Record<string,string|number|boolean>,options:{maxPrice:string;idempotencyKey?:string}):Promise<{data:unknown;request_id:string;page?:{next_cursor?:string;has_more:boolean};meta?:{billing?:unknown}}>;
}
