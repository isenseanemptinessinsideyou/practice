let tasks = JSON.parse(localStorage.getItem('tasks')) || [
  { id: 1, title: 'Prepare weekly sales report', employee: 'Aigerim N.', status: 'Completed', deadline: '2026-03-15' },
  { id: 2, title: 'Update employee task dashboard', employee: 'Intern', status: 'In Progress', deadline: '2026-03-18' },
  { id: 3, title: 'Check client request records', employee: 'Daniyar K.', status: 'Pending', deadline: '2026-03-20' },
  { id: 4, title: 'Test authentication form validation', employee: 'Intern', status: 'Completed', deadline: '2026-03-12' },
  { id: 5, title: 'Prepare monthly workflow summary', employee: 'Malika S.', status: 'In Progress', deadline: '2026-03-25' }
];

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function login() {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  if (!email || !password) {
    alert('Please fill in email and password');
    return;
  }
  document.getElementById('loginPage').classList.add('hidden');
  document.getElementById('app').classList.remove('hidden');
  updateUI();
  refreshTopbarDate();
}

function logout() {
  document.getElementById('app').classList.add('hidden');
  document.getElementById('loginPage').classList.remove('hidden');
}

const PAGE_TITLES = {
  dashboard: 'Dashboard',
  tasks: 'Employee Tasks',
  addTask: 'Add New Task',
  reports: 'Reports',
  profile: 'Profile'
};

function showPage(pageId, navButton) {
  document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
  document.getElementById(pageId).classList.remove('hidden');
  document.querySelectorAll('.nav').forEach(btn => btn.classList.remove('active'));
  if (navButton) navButton.classList.add('active');
  const heading = document.getElementById('topbarHeading');
  if (heading && PAGE_TITLES[pageId]) heading.textContent = PAGE_TITLES[pageId];
  updateUI();
}

function addTask() {
  const title = document.getElementById('taskTitle').value.trim();
  const employee = document.getElementById('employee').value;
  const status = document.getElementById('status').value;
  const deadline = document.getElementById('deadline').value;
  const message = document.getElementById('formMessage');

  if (!title || !deadline) {
    message.textContent = 'Please fill in all required fields.';
    message.style.color = '#b91c1c';
    return;
  }

  tasks.push({ id: Date.now(), title, employee, status, deadline });
  saveTasks();
  message.textContent = 'Task was successfully created.';
  message.style.color = '#166534';
  document.getElementById('taskTitle').value = '';
  document.getElementById('deadline').value = '';
  updateUI();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  updateUI();
}

function updateUI() {
  document.getElementById('totalTasks').textContent = tasks.length;
  document.getElementById('completedTasks').textContent = tasks.filter(t => t.status === 'Completed').length;
  document.getElementById('progressTasks').textContent = tasks.filter(t => t.status === 'In Progress').length;

  const table = document.getElementById('taskTable');
  table.innerHTML = tasks.map(task => `
    <tr>
      <td><span class="task-id">${task.id.toString().slice(-4)}</span></td>
      <td class="task-title">${task.title}</td>
      <td>${task.employee}</td>
      <td><span class="status ${task.status.replace(' ', '')}">${task.status}</span></td>
      <td>${task.deadline}</td>
      <td><button type="button" class="btn btn-danger" onclick="deleteTask(${task.id})">Delete</button></td>
    </tr>
  `).join('');

  const recent = document.getElementById('recentActivity');
  recent.innerHTML = tasks.slice(-4).reverse().map(task => `<li>${task.employee} — ${task.title} (${task.status})</li>`).join('');

  const completed = tasks.filter(t => t.status === 'Completed').length;
  const pending = tasks.filter(t => t.status === 'Pending').length;
  const progress = tasks.filter(t => t.status === 'In Progress').length;
  const efficiency = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;

  document.getElementById('reportText').innerHTML = `
    Total tasks: <b>${tasks.length}</b><br>
    Completed tasks: <b>${completed}</b><br>
    In progress: <b>${progress}</b><br>
    Pending tasks: <b>${pending}</b><br>
    Efficiency rate: <b>${efficiency}%</b>
  `;

  document.getElementById('apiExample').textContent = JSON.stringify({
    status: 200,
    message: 'Tasks retrieved successfully',
    data: tasks.slice(0, 3)
  }, null, 2);
}

function refreshTopbarDate() {
  const el = document.getElementById('topbarDate');
  if (!el) return;
  el.textContent = new Date().toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

updateUI();
refreshTopbarDate();
