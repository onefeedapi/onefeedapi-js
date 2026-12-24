# Douyin Xingtu creator search with Node.js

[简体中文](README.zh-CN.md) · [OneFeedAPI](README.md)

Check the business status and the list shape before filtering creators. An empty array can end this search. If the list is missing, keep the request ID and review the receipt before retrying.

## Try the example and check the result

Run from the repository root.
```sh
node --test test/sdk.test.js
```
Save the example as sample.mjs and run node sample.mjs. Reuse the query for page two and reject any cursor you have seen before.
```js
const reply = {code:"ok", data:{items:[{id:"creator-01", name:"Demo"}]},
  page:{has_more:true, next_cursor:"example-2"}};
const seen = new Set();
if (reply.code !== "ok" || !Array.isArray(reply.data?.items)) {
  throw new Error("Review receipt for " + (reply.request_id ?? "unknown request"));
}
console.log(reply.data.items.map(item => item.id));
const cursor = reply.page?.next_cursor;
if (reply.page?.has_more && cursor && !seen.has(cursor)) {
  seen.add(cursor);
  console.log({query:"road test", search_type:"content", cursor});
}
```

## Endpoint reference

- [Douyin Xingtu creator search](https://onefeedapi.com/apis/douyin/xingtu/creators/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-js&utm_content=reference_en)

Use only public data you are authorized to process. Sample records are fictional. Live calls may incur charges. Review the price and set a budget before requesting another page.

[Sign up for trial credit](https://onefeedapi.com/en/console/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-js&utm_content=guide_en&capability=douyin.xingtu.creators.search) · [Pricing](https://onefeedapi.com/pricing/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-js&utm_content=guide_en)

## [How many orders cover a campaign?](https://github.com/onefeedapi/creator-desk/blob/main/sponsor-break-even/SKILL.md)

Pass fees separately. A 2,400 CNY quote plus 300 CNY in licensing at 41 CNY contribution per order requires 66 orders. Round up before estimating the conversion threshold.

```sh
npx skills add onefeedapi/creator-desk --skill sponsor-break-even
```
