
const { createClient } = supabase;

let projecturl = "https://liyuocmivgcjqhkxofrh.supabase.co";
let publishkey = "sb_publishable_WkRgl9ZTBzPtu9OpCWhaXg_uW75Qzrv";

const client = createClient(projecturl, publishkey);

let todoForm = document.querySelector("#todoForm");
let title = document.querySelector("#title");
let description = document.querySelector("#description");
let todoList = document.querySelector("#todoList");

let totalTasks = document.querySelector("#totalTasks");
let completedTasks = document.querySelector("#completedTasks");
let pendingTasks = document.querySelector("#pendingTasks");
let taskCount = document.querySelector("#taskCount");

let tasks = [];
let currentFilter = "all";


// CHECK LOGIN

async function checkLogin() {

    let { data, error } = await client.auth.getSession();

    if (error || !data.session) {
        window.location.href = "login.html";
        return false;
    }

    return true;
}


// LOGOUT

document.querySelector("#logoutBtn").onclick = async function() {

    await client.auth.signOut();
    window.location.href = "login.html";

};


// LOAD TASKS

async function loadTasks() {

    let { data, error } = await client
        .from("todos")
        .select("*")
        .order("id", { ascending: false });

    if (error) {
        alert(error.message);
        return;
    }

    tasks = data;
    showTasks();
}


// ADD TASK

todoForm.addEventListener("submit", async function(e) {

    e.preventDefault();

    let taskName = title.value.trim();

    if (taskName === "") {
        alert("Please enter task title!");
        return;
    }

    let { error } = await client
        .from("todos")
        .insert([
            {
             
                task: taskName,
                status: "pending"
            }
        ]);

    if (error) {
        alert(error.message);
        return;
    }

    alert("Task added successfully!");

    todoForm.reset();

    loadTasks();

});


// SHOW TASKS

function showTasks() {

    todoList.innerHTML = "";

    let completed = tasks.filter(function(item) {
        return item.status === "completed";
    });

    let pending = tasks.filter(function(item) {
        return item.status === "pending";
    });

    totalTasks.innerText = tasks.length;
    completedTasks.innerText = completed.length;
    pendingTasks.innerText = pending.length;

    let filteredTasks = tasks;

    if (currentFilter === "completed") {
        filteredTasks = completed;
    }

    if (currentFilter === "pending") {
        filteredTasks = pending;
    }

    taskCount.innerText = filteredTasks.length + " Tasks";

    if (filteredTasks.length === 0) {

        todoList.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">☷</div>
                <h3>No tasks yet</h3>
                <p>Your tasks will appear here.</p>
            </div>
        `;

        return;
    }

    filteredTasks.forEach(function(item, index) {

        let div = document.createElement("div");
        div.className = "task-item";

        let heading = document.createElement("h3");
        heading.innerText = (index + 1) + ". " + item.task;

        let status = document.createElement("p");
        status.innerText = "Status: " + item.status;

        let completeBtn = document.createElement("button");
        completeBtn.innerText =
            item.status === "completed" ? "Mark Pending" : "Complete";

        completeBtn.onclick = function() {
            changeStatus(item.id, item.status);
        };

        let deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";

        deleteBtn.onclick = function() {
            deleteTask(item.id);
        };

        div.appendChild(heading);
        div.appendChild(status);
        div.appendChild(completeBtn);
        div.appendChild(deleteBtn);

        todoList.appendChild(div);

    });

}


// CHANGE STATUS

async function changeStatus(id, oldStatus) {

    let newStatus =
        oldStatus === "completed" ? "pending" : "completed";

    let { error } = await client
        .from("todos")
        .update({ status: newStatus })
        .eq("id", id);

    if (error) {
        alert(error.message);
        return;
    }

    loadTasks();

}


// DELETE TASK

async function deleteTask(id) {

    let confirmDelete = confirm("Do you want to delete this task?");

    if (!confirmDelete) {
        return;
    }

    let { error } = await client
        .from("todos")
        .delete()
        .eq("id", id);

    if (error) {
        alert(error.message);
        return;
    }

    loadTasks();

}


// SIDEBAR FILTERS

let filters = document.querySelectorAll("[data-filter]");

filters.forEach(function(link) {

    link.addEventListener("click", function(e) {

        e.preventDefault();

        currentFilter = link.dataset.filter;

        filters.forEach(function(item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

        showTasks();

    });

});


// START DASHBOARD

async function startDashboard() {

    let login = await checkLogin();

    if (login) {
        loadTasks();
    }

}

startDashboard();
