const outcomesSection = document.querySelector('#task-outcomes');
const toolNames = {ego: 'ego browser', bsk: 'BrowserSkill', kitesurf: 'Kitesurf', cloakbrowser: 'CloakBrowser'};
const tr = (zh, en) => window.I18N.pick(zh, en);

async function readJSON(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(url);
  return response.json();
}

try {
  const [rows, catalog, zh] = await Promise.all([
    readJSON('task-outcomes.json?v=1'),
    readJSON('task-catalog.json'),
    readJSON('task-translations.zh.json'),
  ]);
  const tasks = new Map(catalog.tasks.map(task => [task.id, task]));
  function render() {
    for (const [tool, name] of Object.entries(toolNames)) {
      const details = document.getElementById('outcomes-' + tool);
      const cases = rows.filter(row => row.tool === tool).sort((a, b) => Number(a.passed) - Number(b.passed));
      const failed = cases.filter(row => !row.passed).length;
      details.querySelector('summary').textContent = name + ' · ' + tr(`${failed} 项未通过 / ${cases.length} 项`, `${failed} failed / ${cases.length} tasks`);
      const list = details.querySelector('ul');
      list.replaceChildren();
      for (const row of cases) {
        const task = tasks.get(row.task);
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = '#task=' + encodeURIComponent(row.task);
        link.textContent = tr(task.modules.map(module => zh[module.type]?.title ?? module.title).join(' → '), task.title);
        const stage = task.modules[row.firstFailed - 1];
        const failure = stage && !row.passed
          ? tr(` · 首个未通过阶段 ${row.firstFailed}：${zh[stage.type]?.title ?? stage.title}`, ` · First failed stage ${row.firstFailed}: ${stage.title}`)
          : '';
        const overlap = row.overlap ? tr(' · 有调用重叠', ' · Overlapping calls') : '';
        const status = row.passed ? tr('通过', 'Passed') : tr('未通过', 'Failed');
        item.append(link, ` (${row.task}) · ${status} · ` + tr(`已保存 ${row.completed}/${row.total} 阶段`, `${row.completed}/${row.total} stages saved`) + failure + overlap);
        list.append(item);
      }
    }
  }
  render();
  window.addEventListener('languagechange', render);
  function reveal() {
    const details = document.getElementById(location.hash.slice(1));
    if (details?.matches('#task-outcomes details')) details.open = true;
  }
  window.addEventListener('hashchange', reveal);
  outcomesSection.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#task="]');
    if (link) document.getElementById('tasks').scrollIntoView();
  });
  reveal();
} catch {
  outcomesSection.querySelector('[role="status"]').textContent = tr('无法加载任务成绩。', 'Could not load task results.');
}
