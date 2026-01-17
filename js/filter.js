function applyFilters() {
  const status = document.getElementById("filterStatus").value;
  const priority = document.getElementById("filterPriority").value;

  let tasks = getTasks();

  if (status !== "All") {
    tasks = tasks.filter(t => t.status === status);
  }
  if (priority !== "All") {
    tasks = tasks.filter(t => t.priority === priority);
  }

  renderTasks(tasks);
}