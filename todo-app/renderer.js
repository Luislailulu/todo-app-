const fs = require('fs');
const path = require('path');
const dataFile = path.join(__dirname, 'data', 'todos.json');

// 跳转到历史页面
document.getElementById('btn-history').addEventListener('click', () => {
  window.location.href = 'history.html';
});

// 添加事项
document.getElementById('btn-add').addEventListener('click', () => {
  const title = document.getElementById('input-title').value.trim();
  const dueDate = document.getElementById('input-date').value;

  if (!title) { alert('请输入事项名称'); return; }
  if (!dueDate) { alert('请选择计划完成日期'); return; }

  const todos = loadTodos();
  todos.push({
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    title,
    dueDate,
    completed: false,
    completedAt: null
  });
  saveTodos(todos);
  document.getElementById('input-title').value = '';
  document.getElementById('input-date').value = '';
  renderList();
});

// 切换完成状态
function toggleTodo(id) {
  const todos = loadTodos();
  const todo = todos.find(t => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    todo.completedAt = todo.completed ? new Date().toISOString() : null;
    saveTodos(todos);
    renderList();
  }
}

// 加载数据
function loadTodos() {
  try {
    return JSON.parse(fs.readFileSync(dataFile, 'utf-8'));
  } catch {
    return [];
  }
}

// 保存数据
function saveTodos(todos) {
  fs.writeFileSync(dataFile, JSON.stringify(todos, null, 2), 'utf-8');
}

// 渲染待办列表
function renderList() {
  const todos = loadTodos();
  const activeTodos = todos.filter(t => !t.completed);
  const today = new Date().toISOString().split('T')[0];

  activeTodos.sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  document.getElementById('todo-count').textContent = activeTodos.length;

  const ul = document.getElementById('todo-list');
  if (activeTodos.length === 0) {
    ul.innerHTML = '<li class="empty-msg">暂无待办事项</li>';
    return;
  }

  ul.innerHTML = activeTodos.map(t => `
    <li class="todo-item${t.dueDate < today ? ' overdue' : ''}">
      <input type="checkbox" onchange="toggleTodo('${t.id}')">
      <span class="title">${escapeHtml(t.title)}</span>
      <span class="due-date">${t.dueDate}</span>
    </li>
  `).join('');
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// 初始化渲染
renderList();
