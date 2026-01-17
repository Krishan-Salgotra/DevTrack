function renderTasks(tasks) {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((t, i) => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <h3>${t.title}</h3>
      <p>${t.desc}</p>
      <p><b>Priority:</b> ${t.priority}</p>
      <p><b>Status:</b> ${t.status}</p>
      <button onclick="deleteTask(${i})">Delete</button>
    `;
    list.appendChild(div);
  });
}