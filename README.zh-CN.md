# 用 Node.js 调用抖音星图达人搜索 API

[English](README.en.md) · [OneFeedAPI](README.md)

把搜索结果交给下一步筛选前，分别检查业务状态和列表结构。空数组可以结束本次筛选，缺少列表则应记录请求编号，核对回执后再决定是否重试。

## 示例与结果核对

在仓库根目录运行。
```sh
node --test test/sdk.test.js
```
以下代码可保存为 sample.mjs 后运行 node sample.mjs。第二页沿用查询条件，游标已经出现过就停止。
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

## 相关接口与参数

- [抖音星图达人搜索](https://onefeedapi.com/zh/apis/douyin/xingtu/creators/search/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-js&utm_content=reference_zh)

仅使用已授权的公开数据。样例中的记录是虚构的。实时请求可能计费，翻页前请查看单次费用并设置预算。

[免费注册并领取试用额度](https://onefeedapi.com/console/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-js&utm_content=guide_zh&capability=douyin.xingtu.creators.search) · [查看定价](https://onefeedapi.com/zh/pricing/?utm_source=github&utm_medium=referral&utm_campaign=onefeedapi-js&utm_content=guide_zh)

## [星图投放需要多少单才能保本？](https://github.com/onefeedapi/creator-desk/blob/main/sponsor-break-even/SKILL.md)

把报价和授权费分开传给助手。报价 2400 元、授权费 300 元、每单贡献 41 元，需向上取整到 66 单。该门槛不代表销量预测。

```sh
npx skills add onefeedapi/creator-desk --skill sponsor-break-even
```
