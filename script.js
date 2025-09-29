const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const clearBtn = document.getElementById('clearBtn');
const taskList = document.getElementById('taskList');

// Load tasks from LocalStorage
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
tasks.forEach(task => addTaskToDOM(task.text, task.completed));

addBtn.addEventListener('click', () => {
  const taskText = taskInput.value.trim();
  if (taskText !== '') {
    addTaskToDOM(taskText);
    tasks.push({ text: taskText, completed: false });
    localStorage.setItem('tasks', JSON.stringify(tasks));
    taskInput.value = '';
  }
});

clearBtn.addEventListener('click', () => {
  if(confirm("Are you sure you want to delete all tasks?")) {
    tasks = [];
    localStorage.removeItem('tasks');
    taskList.innerHTML = '';
  }
});

function addTaskToDOM(text, completed = false) {
  const li = document.createElement('li');

  // Task text
  const span = document.createElement('span');
  span.textContent = text;
  if (completed) span.classList.add('completed');
  span.addEventListener('click', () => {
    span.classList.toggle('completed');
    tasks = tasks.map(t =>
      t.text === text ? { text, completed: span.classList.contains('completed') } : t
    );
    localStorage.setItem('tasks', JSON.stringify(tasks));
  });

  // Delete button
  const delBtn = document.createElement('button');
  delBtn.textContent = 'X';
  delBtn.addEventListener('click', () => {
    li.remove();
    tasks = tasks.filter(t => t.text !== text);
    localStorage.setItem('tasks', JSON.stringify(tasks));
  });

  li.appendChild(span);
  li.appendChild(delBtn);
  taskList.appendChild(li);
}