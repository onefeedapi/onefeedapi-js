# 用 Node.js 调用抖音星图达人搜索 API · Douyin Xingtu creator search with Node.js

### Find WeChat Channels endpoints before paying for a video

[Install @onefeedapi/sdk](https://www.npmjs.com/package/@onefeedapi/sdk) with Node 20+. Save this as shortlist.mjs and run it with Node. It reads the public catalog without sending a key. It does not submit a video.

```js
import { OneFeedAPI } from '@onefeedapi/sdk'
const catalog = await new OneFeedAPI().catalog()
const ids = ['wechat_channels.videos.transcript.get', 'wechat_channels.videos.comments.list']
console.table(catalog.filter(row => ids.includes(row.id)).map(row => ({
  operation: row.id, cost: row.pricing.label_en, inputs: row.request_schema.map(p => p.name).join(', ')
})))
```

For a transcript, start with a public share URL and keep the returned job for polling. For comments, use a video ID and budget for each page. [Batch and CSV examples in Python](https://github.com/onefeedapi/onefeedapi-python/blob/main/exporters/RESEARCH.md)

OneFeedAPI 提供小红书笔记搜索、抖音热榜和微信公众号文章查询等多平台接口。可先查看[实时价格](https://onefeedapi.com/zh/pricing/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-js)，再决定是否调用。请求失败不扣费。成功返回空列表可能计费，批量任务按成功子请求结算。

Search RedNote notes, check Douyin trends or retrieve WeChat articles across the supported platforms. Check [live prices](https://onefeedapi.com/pricing/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-js) before making a request. Failed requests are free. Successful empty pages can cost credits. Batch jobs charge only for successful components.

[中文教程](README.zh-CN.md) · [English guide](README.en.md)

[免费注册并领取试用额度](https://onefeedapi.com/console/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-js&utm_content=readme_zh&capability=douyin.xingtu.creators.search) · [查看定价](https://onefeedapi.com/zh/pricing/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-js&utm_content=readme_zh) · [Sign up for trial credit](https://onefeedapi.com/en/console/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-js&utm_content=readme_en&capability=douyin.xingtu.creators.search) · [Pricing](https://onefeedapi.com/pricing/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-js&utm_content=readme_en)

把搜索结果交给下一步筛选前，分别检查业务状态和列表结构。空数组可以结束本次筛选，缺少列表则应记录请求编号，核对回执后再决定是否重试。

Check the business status and the list shape before filtering creators. An empty array can end this search. If the list is missing, keep the request ID and review the receipt before retrying.

| 中文接口文档 | API reference |
|---|---|
| [抖音星图达人搜索](https://onefeedapi.com/zh/apis/douyin/xingtu/creators/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-js&utm_content=reference_zh) | [Douyin Xingtu creator search](https://onefeedapi.com/apis/douyin/xingtu/creators/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-js&utm_content=reference_en) |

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

[Docs](https://onefeedapi.com/docs/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-js) · [中文文档](https://onefeedapi.com/zh/docs/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-js) · [Pricing](https://onefeedapi.com/pricing/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-js)

Contact: support@onefeedapi.com

Requests include the fixed X-Source label npm-sdk for aggregate client statistics. No device identifier is generated. [Console](https://onefeedapi.com/console/?utm_source=github&utm_medium=package&utm_campaign=npm-sdk)

**[JavaScript 处理长编号](https://onefeedapi.com/docs/sdk/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-js&utm_content=field_note)**

从 CSV 读取视频编号时保持字符串类型。用 Number 转换超过安全整数范围的编号会改变末位。

Keep IDs such as `9007199254740993` as strings from import through serialization.

## [星图投放需要多少单才能保本？ · How many orders cover a campaign?](https://github.com/onefeedapi/creator-desk/blob/main/sponsor-break-even/SKILL.md)

把报价和授权费分开传给助手。报价 2400 元、授权费 300 元、每单贡献 41 元，需向上取整到 66 单。该门槛不代表销量预测。

Pass fees separately. A 2,400 CNY quote plus 300 CNY in licensing at 41 CNY contribution per order requires 66 orders. Round up before estimating the conversion threshold.

```sh
npx skills add onefeedapi/creator-desk --skill sponsor-break-even
```
