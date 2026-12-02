const DATA = [
  {
    "tool": "ego",
    "buckets": [
      {
        "name": "single",
        "passed": 12,
        "total": 12,
        "weight": 0.4
      },
      {
        "name": "combo",
        "passed": 4,
        "total": 4,
        "weight": 0.3
      },
      {
        "name": "journey",
        "passed": 1,
        "total": 2,
        "weight": 0.3
      }
    ],
    "passed": 17,
    "total": 18,
    "uncached": 660579,
    "cached": 13936512,
    "output": 59380,
    "tokens": 14656471,
    "modelOutputs": 362,
    "agentCalls": 344,
    "cliCalls": 311,
    "guards": 4,
    "snapshot": "2026-11-16",
    "overall": {
      "date": "2026-11-16",
      "condition": "mixed serial/parallel",
      "tool": "ego",
      "attempts": 22,
      "passed": 21,
      "total_tokens": 15656622,
      "cached_input_tokens": 14833664,
      "uncached_input_tokens": 758461,
      "output_tokens": 64497,
      "model_outputs": 399,
      "agent_tool_calls": 377,
      "browser_cli_calls": 340,
      "agent_tool_ms": 582140,
      "tool_ms": 544292,
      "wall_ms": 2883548
    }
  },
  {
    "tool": "bsk",
    "buckets": [
      {
        "name": "single",
        "passed": 10,
        "total": 12,
        "weight": 0.4
      },
      {
        "name": "combo",
        "passed": 3,
        "total": 4,
        "weight": 0.3
      },
      {
        "name": "journey",
        "passed": 0,
        "total": 2,
        "weight": 0.3
      }
    ],
    "passed": 13,
    "total": 18,
    "uncached": 846695,
    "cached": 20901504,
    "output": 89514,
    "tokens": 21837713,
    "modelOutputs": 526,
    "agentCalls": 508,
    "cliCalls": 841,
    "guards": 4,
    "snapshot": "2026-11-16",
    "overall": {
      "date": "2026-11-16",
      "condition": "mixed serial/parallel",
      "tool": "bsk",
      "attempts": 22,
      "passed": 17,
      "total_tokens": 23973067,
      "cached_input_tokens": 22879744,
      "uncached_input_tokens": 993126,
      "output_tokens": 100197,
      "model_outputs": 606,
      "agent_tool_calls": 584,
      "browser_cli_calls": 934,
      "agent_tool_ms": 294196,
      "tool_ms": 175255,
      "wall_ms": 3718232
    }
  },
  {
    "tool": "kitesurf",
    "buckets": [
      {
        "name": "single",
        "passed": 9,
        "total": 12,
        "weight": 0.4
      },
      {
        "name": "combo",
        "passed": 1,
        "total": 4,
        "weight": 0.3
      },
      {
        "name": "journey",
        "passed": 0,
        "total": 2,
        "weight": 0.3
      }
    ],
    "passed": 10,
    "total": 18,
    "uncached": 685392,
    "cached": 9984640,
    "output": 51144,
    "tokens": 10721176,
    "modelOutputs": 323,
    "agentCalls": 305,
    "cliCalls": 1144,
    "guards": 1,
    "snapshot": "2026-11-16",
    "overall": {
      "date": "2026-11-16",
      "condition": "mixed serial/parallel",
      "tool": "kitesurf",
      "attempts": 22,
      "passed": 11,
      "total_tokens": 12412427,
      "cached_input_tokens": 11578240,
      "uncached_input_tokens": 773878,
      "output_tokens": 60309,
      "model_outputs": 390,
      "agent_tool_calls": 368,
      "browser_cli_calls": 1202,
      "agent_tool_ms": 336571,
      "tool_ms": 280463,
      "wall_ms": 2514568
    }
  },
  {
    "tool": "cloakbrowser",
    "buckets": [
      {
        "name": "single",
        "passed": 12,
        "total": 12,
        "weight": 0.4
      },
      {
        "name": "combo",
        "passed": 4,
        "total": 4,
        "weight": 0.3
      },
      {
        "name": "journey",
        "passed": 2,
        "total": 2,
        "weight": 0.3
      }
    ],
    "passed": 18,
    "total": 18,
    "uncached": 747213,
    "cached": 23932544,
    "output": 58878,
    "tokens": 24738635,
    "modelOutputs": 459,
    "agentCalls": 441,
    "cliCalls": 1508,
    "guards": 4,
    "snapshot": "2026-11-30",
    "protocolFlags": 4,
    "overall": {
      "date": "2026-11-30",
      "condition": "serial",
      "tool": "cloakbrowser",
      "attempts": 22,
      "passed": 22,
      "total_tokens": 25856325,
      "cached_input_tokens": 24952320,
      "uncached_input_tokens": 836622,
      "output_tokens": 67383,
      "model_outputs": 502,
      "agent_tool_calls": 480,
      "browser_cli_calls": 1570,
      "agent_tool_ms": 626061,
      "tool_ms": 621856,
      "wall_ms": 3112409
    }
  }
];

const names = { ego: 'ego browser', bsk: 'BrowserSkill', kitesurf: 'Kitesurf', cloakbrowser: 'CloakBrowser' };
const tr = (zh,en) => window.I18N.pick(zh,en);
const toolLabel = r => names[r.tool] + (r.protocolFlags ? ' <a class="protocol-marker" href="#protocol-notes" aria-label="'+tr('查看调用重叠备注','Read overlapping-call caveat')+'">*</a>' : '');
const format = n => n.toLocaleString(window.I18N.lang === 'zh' ? 'zh-CN' : 'en-US');
const labels = { composite: '综合分', quality: '完成质量', valueIndex: 'Token 性价比指数' };
const captions = { composite: '质量分与 Token 性价比指数的加权平均。', quality: '单项 40% + 组合 30% + 长程 30%。满分 100。', valueIndex: '每 Token 带来的质量分；本组最高者 = 100。不是实际美元成本。' };
const quality = document.getElementById('quality-weight');
const cache = document.getElementById('cache-weight');
const output = document.getElementById('output-weight');
let metric = 'composite';
function compute(q, c, o) {
  if (![q, c, o].every(Number.isFinite) || q < 0 || q > 100 || c < 0 || o < 0 || c > 100 || o > 100) throw Error(tr('请输入 0–100 范围内的有效权重。','Enter valid weights between 0 and 100.'));
  const rows = DATA.map(row => {
    const quality = 100 * row.buckets.reduce((n, b) => n + b.weight * b.passed / b.total, 0);
    const units = row.uncached + row.cached * c + row.output * o;
    return { ...row, quality, efficiency: quality / units };
  });
  const best = Math.max(...rows.map(r => r.efficiency));
  return rows.map(r => ({ ...r, valueIndex: 100 * r.efficiency / best, composite: r.quality * q / 100 + (100 - q) * r.efficiency / best }));
}
function render() {
  try {
    if (!cache.value.trim() || !output.value.trim()) throw Error(tr('请输入有效的相对成本权重。','Enter valid relative token-cost weights.'));
    const rows = compute(Number(quality.value), Number(cache.value), Number(output.value));
    const ordered = [...rows].sort((a, b) => b[metric] - a[metric]);
    document.getElementById('error').textContent = '';
    document.getElementById('quality-label').textContent = quality.value + '%';
    const translatedLabels={composite:tr('综合分','Composite score'),quality:tr('完成质量','Task quality'),valueIndex:tr('Token 性价比指数','Token-value index')};
    const label=translatedLabels[metric];
    document.getElementById('metric-heading').textContent = label;
    document.getElementById('chart-caption').textContent = window.I18N.lang==='zh'?captions[metric]:{composite:'A weighted average of task quality and token value.',quality:'Singles 40% + combinations 30% + journeys 30%. Maximum: 100.',valueIndex:'Quality per token; the best tool in this dataset = 100. Not actual dollar cost.'}[metric];
    document.getElementById('bars').innerHTML = ordered.map(r => `<div class="bar-row"><div class="bar-label">${toolLabel(r)}<span>${r.passed} / 18 ${tr('功能通过','passes')}</span></div><div class="bar-track" role="meter" aria-label="${names[r.tool]} ${label}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.min(100,r[metric]).toFixed(2)}"><div class="bar-fill" style="width:${Math.min(100,r[metric])}%"></div></div><div class="bar-value">${r[metric].toFixed(1)}</div></div>`).join('');
    document.getElementById('scores').innerHTML = [...rows].sort((a,b)=>b.composite-a.composite).map(r => `<tr><td>${toolLabel(r)}</td><td><a href="#outcomes-${r.tool}">${r.passed} / 18</a></td><td>${r.quality.toFixed(1)}</td><td>${r.valueIndex.toFixed(1)}</td><td class="emphasis">${r.composite.toFixed(1)}</td><td>${(r.tokens/1e6).toFixed(2)}</td><td>${r.guards}<small> / 4</small></td></tr>`).join('');
    document.getElementById('coverage').innerHTML = rows.map(r=>`<tr><td>${toolLabel(r)}</td>${r.buckets.map(b=>`<td>${b.passed}</td>`).join('')}<td>${r.modelOutputs}</td><td>${r.agentCalls}</td><td>${r.cliCalls}</td></tr>`).join('');
    document.getElementById('totals').innerHTML = rows.map(r => { const a=r.overall; return `<tr><td>${toolLabel(r)}<small>${r.snapshot}</small></td><td><a href="#outcomes-${r.tool}">${a.passed} / 22</a></td><td>${format(a.total_tokens)}</td><td>${a.model_outputs}</td><td>${a.agent_tool_calls}</td><td>${format(a.browser_cli_calls)}</td><td>${(a.tool_ms/1000).toFixed(1)}</td><td>${(a.wall_ms/60000).toFixed(1)}</td></tr>`; }).join('');
    document.getElementById('token-breakdown').innerHTML = rows.map(r => { const a=r.overall; return `<tr><td>${toolLabel(r)}</td><td>${format(a.uncached_input_tokens)}</td><td>${format(a.cached_input_tokens)}</td><td>${format(a.output_tokens)}</td><td>${(a.agent_tool_ms/1000).toFixed(1)}</td></tr>`; }).join('');
    document.getElementById('ranking').textContent = label + tr('排序：',' ranking: ') + ordered.map(r => names[r.tool] + ' ' + r[metric].toFixed(1)).join(tr('，',', '));
  } catch(e) { document.getElementById('error').textContent = e.message; }
}
for (const control of [quality, cache, output]) control.addEventListener('input', render);
for (const button of document.querySelectorAll('[data-metric]')) button.addEventListener('click', () => {
  metric = button.dataset.metric;
  for (const other of document.querySelectorAll('[data-metric]')) other.setAttribute('aria-pressed', String(other === button));
  render();
});
document.getElementById('reset').addEventListener('click', () => { quality.value = 80; cache.value = 1; output.value = 1; render(); });
render();

window.addEventListener('languagechange',render);
