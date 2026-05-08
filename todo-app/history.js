const fs = require('fs');
const path = require('path');
const dataFile = path.join(__dirname, 'data', 'todos.json');
const _escDiv = document.createElement('div');

document.getElementById('btn-back').addEventListener('click', () => {
  window.location.href = 'index.html';
});

function loadTodos() {
  try {
    return JSON.parse(fs.readFileSync(dataFile, 'utf-8'));
  } catch {
    return [];
  }
}

function renderHistory() {
  const todos = loadTodos();
  const completedTodos = todos.filter(t => t.completed);

  completedTodos.sort((a, b) => {
    if (!a.completedAt || !b.completedAt) return 0;
    return b.completedAt.localeCompare(a.completedAt);
  });

  const ul = document.getElementById('history-list');
  if (completedTodos.length === 0) {
    ul.innerHTML = '<li class="empty-msg">暂无已完成事项</li>';
    return;
  }

  ul.innerHTML = completedTodos.map(t => {
    const completedDate = t.completedAt
      ? new Date(t.completedAt).toLocaleDateString('zh-CN')
      : '';
    return `
      <li class="history-item">
        <span class="title">${escapeHtml(t.title)}</span>
        <span class="meta">计划: ${t.dueDate} 完成: ${completedDate}</span>
      </li>
    `;
  }).join('');
}

function escapeHtml(text) {
  _escDiv.textContent = text;
  return _escDiv.innerHTML;
}

renderHistory();
