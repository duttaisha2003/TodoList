// const input=document.getElementById("inp");
// const button=document.getElementById("btn");
// const form=document.getElementById("form");
// const res=document.getElementById("result");
// window.addEventListener("DOMContentLoaded", () => {
//     const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
//     savedTasks.forEach(({ text, completed }) => {
//         addTaskToDOM(text, completed);
//     });
// });




// form.addEventListener("submit", (event) => {
//     event.preventDefault();
//     addTaskToDOM(val, false);
// saveTask(val, false);
// input.value = "";
//     function addTaskToDOM(val, completed) {
//     const taskDiv = document.createElement("div");
//     taskDiv.style.display = "flex";
//     taskDiv.style.alignItems = "center";
//     taskDiv.style.gap = "10px";

//     const chBox = document.createElement("input");
//     chBox.type = "checkbox";
//     chBox.checked = completed;

//     const taskText = document.createElement("span");
//     taskText.textContent = val;

//     if (completed) {
//         taskText.style.textDecoration = "line-through";
//         taskText.style.color = "gray";
//     }

//     const cross = document.createElement("button");
//     cross.textContent = "DEL";
//     cross.style.justifyContent = "space-between";

//     chBox.addEventListener("change", () => {
//         if (chBox.checked) {
//             taskText.style.textDecoration = "line-through";
//             taskText.style.color = "gray";
//         } else {
//             taskText.style.textDecoration = "none";
//             taskText.style.color = "black";
//         }
//         updateTask(val, chBox.checked);
//     });

//     cross.addEventListener("click", () => {
//         res.removeChild(taskDiv);
//         deleteTask(val);
//     });

//     taskDiv.appendChild(chBox);
//     taskDiv.appendChild(taskText);
//     taskDiv.appendChild(cross);
//     res.appendChild(taskDiv);
// }
// function saveTask(text, completed) {
//     const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
//     tasks.push({ text, completed });
//     localStorage.setItem("tasks", JSON.stringify(tasks));
// }

// function updateTask(text, completed) {
//     const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
//     const idx = tasks.findIndex(t => t.text === text);
//     if (idx !== -1) {
//         tasks[idx].completed = completed;
//         localStorage.setItem("tasks", JSON.stringify(tasks));
//     }
// }

// function deleteTask(text) {
//     let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
//     tasks = tasks.filter(t => t.text !== text);
//     localStorage.setItem("tasks", JSON.stringify(tasks));
// }
// //     const val = input.value;
// //     if (val === "") return;
    

// //     // Create a container for one task
// //     const taskDiv = document.createElement("div");
// //     taskDiv.style.display = "flex";
// //     taskDiv.style.alignItems = "center";
// //     taskDiv.style.gap = "10px";
    

// //     // Create checkbox
// //     const chBox = document.createElement("input");
// //     chBox.type = "checkbox";

// //     // Create text span
// //     const taskText = document.createElement("span");
// //     taskText.textContent = val;

// //     const cross= document.createElement("button");
// //     cross.textContent="DEL";
    
  
// //     // Add line-through when checked
// //     chBox.addEventListener("change", () => {
// //         if (chBox.checked) {

// //             taskText.style.textDecoration = "line-through";
// //             taskText.style.color = "gray";
// //         } else {
// //             taskText.style.textDecoration = "none";
// //             taskText.style.color = "black";
// //         }
// //     });
    
// //     cross.addEventListener("click", (event) => {
// //         res.removeChild(taskDiv);
// //     });
// //     // Add to task div
// //     taskDiv.appendChild(chBox);
// //     taskDiv.appendChild(taskText);
// //     taskDiv.appendChild(cross);

// //     // Append task div to result
// //     res.appendChild(taskDiv);
    
// //     function saveTask(text, completed) {
// //     const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
// //     tasks.push({ text, completed });
// //     localStorage.setItem("tasks", JSON.stringify(tasks));
// // }

// //     // Clear input
// //     input.value = "";
// });

const input = document.getElementById("inp");
const button = document.getElementById("btn");
const form = document.getElementById("form");
const res = document.getElementById("result");

// Load tasks from localStorage
window.addEventListener("DOMContentLoaded", () => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    savedTasks.forEach(({ text, completed }) => {
        addTaskToDOM(text, completed);
    });
});

// Submit handler
form.addEventListener("submit", (event) => {
    event.preventDefault();
    const val = input.value.trim();
    if (val === "") return;

    addTaskToDOM(val, false);
    saveTask(val, false);
    input.value = "";
});

// Helper: Add task to UI
function addTaskToDOM(val, completed) {
    const taskDiv = document.createElement("div");
    taskDiv.style.display = "flex";
    taskDiv.style.alignItems = "center";
    taskDiv.style.gap = "10px";

    const chBox = document.createElement("input");
    chBox.type = "checkbox";
    chBox.checked = completed;

    const taskText = document.createElement("span");
    taskText.textContent = val;

    if (completed) {
        taskText.style.textDecoration = "line-through";
        taskText.style.color = "gray";
    }

    const cross = document.createElement("button");
    cross.textContent = "DEL";
    cross.style.justifyContent = "space-between";

    chBox.addEventListener("change", () => {
        if (chBox.checked) {
            taskText.style.textDecoration = "line-through";
            taskText.style.color = "gray";
        } else {
            taskText.style.textDecoration = "none";
            taskText.style.color = "black";
        }
        updateTask(val, chBox.checked);
    });

    cross.addEventListener("click", () => {
        res.removeChild(taskDiv);
        deleteTask(val);
    });
    const dt=new Date();
    taskDiv.appendChild(chBox);
    taskDiv.appendChild(taskText);
    taskDiv.appendChild(cross);
    res.appendChild(taskDiv);
}

// Helper: Save new task
function saveTask(text, completed) {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push({ text, completed });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Helper: Update task status
function updateTask(text, completed) {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const idx = tasks.findIndex(t => t.text === text);
    if (idx !== -1) {
        tasks[idx].completed = completed;
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }
}

// Helper: Delete task
function deleteTask(text) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.filter(t => t.text !== text);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

