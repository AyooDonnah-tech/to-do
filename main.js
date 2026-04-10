const input = document.querySelector("#taskInput")
const addBtn = document.querySelector("#addBtn")
const list = document.querySelector("#tasklist")


addBtn.addEventListener("click", function(){
    const newTask = input.value.trim();
    if (newTask === "") {
        alert ("please enter a task");
        return;
    }

    const li = document.createElement("li");
    li.textContent = newTask;
list.appendChild(li);

const editBtn = document.createElement("button")
editBtn.textContent = "edit";
editBtn.addEventListener("click", function(){
    const updatedTask = prompt("enter the updated task", li.innerText)
    if(updatedTask !== null && updatedTask.trim() !== ""){
        li.textContent = updatedTask.trim()
        li.appendChild(editBtn)
    }
})

const deleteBtn = document.createElement("button")
deleteBtn.textContent ="delete"
li.appendChild(deleteBtn)
deleteBtn.addEventListener("click", function(){
    li.remove()
})

input value == ""

})

