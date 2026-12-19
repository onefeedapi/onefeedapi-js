# OneFeedAPI for Node.js

[@onefeedapi/sdk on npm](https://www.npmjs.com/package/@onefeedapi/sdk) · Node.js SDK for OneFeedAPI social data queries with per-request USD limits and billing receipts.

Discover APIs without a key. Requires Node.js 20+. Install the SDK and save the example as `catalog.mjs`, then run `node catalog.mjs`.

```sh
npm install @onefeedapi/sdk
```

```js
import { OneFeedAPI } from '@onefeedapi/sdk';
const api = new OneFeedAPI();
console.log((await api.catalog()).filter(c => c.id.includes('xingtu')));
```

For a **paid** page set ONEFEED_API_KEY and run the following after creating the client.

```js
const result = await api.call('douyin.xingtu.creators.search',
  {query:'electric cars', search_type:'content'}, {maxPrice:'0.004'});
console.log(result.data, result.page, result.meta?.billing);
```

Each page is a separate GET request. No automatic retries. To retry the same request, provide the same unique idempotencyKey. Keep IDs as strings. Use a new key for a new cursor. HTTP errors expose requestId and billing when provided.

中文：目录查询免费。数据查询可能扣费，包括空结果及确认计费的异常。每次传入美元费用上限，翻页需再次确认预算。仅在服务器端使用。

[Docs](https://onefeedapi.com/docs/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-js) · [中文文档](https://onefeedapi.com/zh/docs/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-js) · [Pricing](https://onefeedapi.com/pricing/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-js) · [Console](https://onefeedapi.com/console/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-js)

Contact: support@onefeedapi.com

Requests include the fixed X-Source label npm-sdk for aggregate client statistics. No device identifier is generated. [Console](https://onefeedapi.com/console/?utm_source=github&utm_medium=package&utm_campaign=npm-sdk)

**[JavaScript 处理长编号](https://onefeedapi.com/docs/sdk/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-js&utm_content=field_note)**

从 CSV 读取视频编号时保持字符串类型。用 Number 转换超过安全整数范围的编号会改变末位。

Keep IDs such as `9007199254740993` as strings from import through serialization.
