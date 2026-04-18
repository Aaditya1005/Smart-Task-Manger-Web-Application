let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

// Save to localStorage
function save() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Add task
function addTask() {
  const text     = document.getElementById('task-input').value.trim();
  const category = document.getElementById('task-category').value;
  const priority = document.getElementById('task-priority').value;

  if (!text) { alert('Please enter a task!'); return; }

  tasks.unshift({
    id: Date.now(),
    text,
    category,
    priority,
    completed: false,
    date: new Date().toLocaleDateString('en-IN')
  });

  save();
  render();
  document.getElementById('task-input').value = '';
}

// Toggle complete
function toggleTask(id) {
  tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
  save();
  render();
}

// Delete task
function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  save();
  render();
}

// Clear completed
function clearCompleted() {
  tasks = tasks.filter(t => !t.completed);
  save();
  render();
}

// Set filter
function setFilter(filter, btn) {
  currentFilter = filter;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  render();
}

// Theme toggle
function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  document.getElementById('theme-icon').className = isDark ? 'fas fa-sun' : 'fas fa-moon';
  localStorage.setItem('theme', isDark ? 'light' : 'dark');
}

// Render
function render() {
  const list = document.getElementById('task-list');

  // Filter tasks
  let filtered = tasks.filter(t => {
    if (currentFilter === 'active')    return !t.completed;
    if (currentFilter === 'completed') return t.completed;
    if (['Work','Study','Health','Shopping','Personal','General'].includes(currentFilter))
      return t.category === currentFilter;
    return true;
  });

  // Progress
  const total     = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const percent   = total === 0 ? 0 : Math.round((completed / total) * 100);
  document.getElementById('progress-fill').style.width = percent + '%';
  document.getElementById('progress-text').textContent = `${completed} / ${total} tasks completed`;
  document.getElementById('remaining-count').textContent =
    `${tasks.filter(t => !t.completed).length} task(s) remaining`;

  // Empty state
  if (filtered.length === 0) {
    list.innerHTML = `<p class="empty">No tasks found! Add one above 🎉</p>`;
    return;
  }

  list.innerHTML = filtered.map(t => `
    <div class="task-item ${t.completed ? 'completed' : ''}">
      <div class="task-check ${t.completed ? 'checked' : ''}" onclick="toggleTask(${t.id})"></div>
      <div class="task-info">
        <p class="task-text">${t.text}</p>
        <div class="task-meta">
          <span class="badge">${t.category}</span>
          <span class="badge ${t.priority.toLowerCase()}">${t.priority} Priority</span>
          <span class="badge">${t.date}</span>
        </div>
      </div>
      <button class="delete-btn" onclick="deleteTask(${t.id})">
        <i class="fas fa-trash"></i>
      </button>
    </div>
  `).join('');
}

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);
document.getElementById('theme-icon').className = savedTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';

// Show today's date
document.getElementById('date-display').textContent =
  new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

// Initial render
render();