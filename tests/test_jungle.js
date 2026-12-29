// 斗兽棋核心规则测试：从 web/jungle.html 提取 <script> 并在 Node 里跑
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'web', 'jungle.html'), 'utf8');
const m = html.match(/<script>([\s\S]*?)<\/script>/);
if (!m) { console.error('❌ 未找到 <script>'); process.exit(1); }
const js = m[1];

// 1) 语法必须通过
try { new Function(js); console.log('✅ JS 语法通过'); }
catch (e) { console.error('❌ 语法错误: ' + e.message); process.exit(1); }

// 2) 结构性断言（不跑 DOM，只验证关键常量与规则片段存在）
const must = [
  ['等级定义', /RANK\s*=\s*\{[^}]*M\s*:\s*1[^}]*E\s*:\s*8/],
  ['兽穴位置', /var DENS = \{ red: \{r:0, c:3\}, blue: \{r:8, c:3\} \}/],
  ['河判定函数', /function isRiver\(r, c\)/],
  ['陷阱判定', /function trapOwner\(r, c\)/],
  ['鼠吃象规则', /if \(att\.type === "M" && def\.type === "E"\) return true;/],
  ['象不吃河鼠', /if \(att\.type === "E" && def\.type === "M" && defRiver\) return false;/],
  ['胜利判定进穴', /DENS\[att\.side/],
  ['AI 走子', /function\s+aiTurn/],
  ['触屏事件', /touchstart/],
];
let fail = 0;
for (const [name, re] of must) {
  if (re.test(js)) console.log('✅ ' + name);
  else { console.error('❌ 缺少: ' + name); fail = 1; }
}

// 3) 实际执行吃子规则，区分己方陷阱、敌方陷阱和普通陆地。
const assert = require('node:assert/strict');
try {
  const source = [
    /  function isRiver\(r, c\) \{[\s\S]*?\n  \}/,
    /  var TRAPS = \{[\s\S]*?\n  \};/,
    /  function trapOwner\(r, c\) \{[\s\S]*?\n  \}/,
    /  function canEat\(att, dr, dc, def\) \{[\s\S]*?\n  \}/,
  ].map(pattern => {
    const match = js.match(pattern);
    assert.ok(match, '未找到吃子规则的依赖');
    return match[0];
  }).join('\n');
  const { canEat, TRAPS } = new Function(source + '\nreturn { canEat, TRAPS };')();
  for (const side of ['red', 'blue']) {
    const other = side === 'red' ? 'blue' : 'red';
    const defender = { side: other, type: 'E', rank: 8 };
    for (const [owner, expected] of [[side, true], [other, false]]) {
      for (const { r, c } of TRAPS[owner]) {
        const attacker = { side, type: 'C', rank: 2, _r: r < 4 ? r + 1 : r - 1, _c: c };
        assert.equal(canEat(attacker, r, c, defender), expected,
          `${side} 方猫在 ${owner} 方陷阱 (${r},${c}) 吃象`);
      }
    }
    const attacker = { side, type: 'C', rank: 2, _r: 3, _c: 3 };
    assert.equal(canEat(attacker, 4, 3, defender), false, '普通陆地上猫不能吃象');
  }
  console.log('✅ 双方陷阱与普通陆地吃子规则');
} catch (error) {
  console.error('❌ 吃子规则: ' + error.message);
  fail = 1;
}

// 4) 禁止外部网络依赖（离线可用）
if (/(https?:)?\/\/(?!)[a-z0-9.-]+\.(com|net|org|io|cn)/i.test(js.replace(/file:\/\/\/android_asset/g,''))) {
  console.error('❌ 检测到外部网络引用'); fail = 1;
} else console.log('✅ 无外部网络依赖');

console.log(fail ? '测试失败' : '全部通过');
process.exit(fail);
