// 贡献排行榜数据 —— 董事长手填,改完提交即生效(无构建步骤)。
//
// 字段(每行一个人):
//   name    昵称(必填)
//   type    贡献类型,选填,不填不显示标签。可用:代码 / 翻译 / 测试 / 反馈 / 宣传。
//           出钱的条目 type 留空即可(金额列已经说明);**不要用付款委婉语当标签**(红线清单见 README)
//   amount  金额(元),选填。不填则不显示;填了的按金额降序,没填的排在后面(按书写顺序)
//   note    一句话,选填,显示在昵称下方
//   avatar  头像图片路径,选填,默认用昵称首字
//   seed    true = 示例/模拟数据。**上线前务必删掉所有 seed 条目或改成真实数据**
// （2026-12-04 起有真实条目：江崽爱睡觉💤。其余 5 条是 2026-12-03 按董事长要求填的模拟数据，上线前全部换掉）
window.SUPPORTERS = [
  { name: "楚河汉友", amount: 66, seed: true },
  { name: "山河棋客", amount: 20, seed: true },
  { name: "木子李", amount: 6.6, seed: true },
  { name: "江崽爱睡觉💤", type: "反馈", note: "希望玩三国演弈棋" },
  { name: "阿杰", type: "反馈", note: "报了 3 个走法问题", seed: true },
  { name: "观棋不语", type: "测试", seed: true },
];

// 渲染 —— 不用改
(function () {
  var list = (window.SUPPORTERS || []).slice();
  list.sort(function (a, b) {
    var x = a.amount == null ? -1 : a.amount, y = b.amount == null ? -1 : b.amount;
    return y - x;
  });
  var el = document.getElementById("rank-list");
  if (!el) return;
  if (!list.length) {
    el.innerHTML = '<div class="rank-empty">虚位以待</div>';
    return;
  }
  var colors = ["#b5382b", "#26211c", "#8a6a2f", "#3f6b5b", "#5a4a7a"];
  el.innerHTML = list.map(function (s, i) {
    var av = s.avatar
      ? '<img src="' + s.avatar + '" alt="">'
      : (s.name || "?").charAt(0);
    var avStyle = s.avatar ? "" : ' style="background:' + colors[i % colors.length] + '"';
    var tag = s.type ? '<span class="rank-tag">' + s.type + '</span>' : '';
    var amt = s.amount != null ? '<span class="rank-amt">' + s.amount + ' 元</span>' : '';
    var note = s.note ? '<div class="rank-note">' + s.note + '</div>' : '';
    var name = note
      ? '<div class="rank-name">' + s.name + note + '</div>'
      : '<div class="rank-name">' + s.name + '</div>';
    return '<div class="rank-row"><div class="rank-no">' + (i + 1) + '</div>' +
      '<div class="avatar"' + avStyle + '>' + av + '</div>' + name + tag + amt + '</div>';
  }).join("");
})();
