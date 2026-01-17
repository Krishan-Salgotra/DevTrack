function addTask() {
  const title = document.getElementById("title").value;
  const desc = document.getElementById("desc").value;
  const priority = document.getElementById("priority").value;
  const status = document.getElementById("status").value;

  if (!title) return alert("Title required");

  const tasks = getTasks();
  tasks.push({ title, desc, priority, status });
  saveTasks(tasks);

  renderTasks(tasks);
  document.querySelector(".form").reset?.();
}

function deleteTask(index) {
  const tasks = getTasks();
  tasks.splice(index, 1);
  saveTasks(tasks);
  renderTasks(tasks);
}

renderTasks(getTasks());