const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");

addBtn.addEventListener("click", addTodo);

function addTodo() {
  const task = input.value.trim();
  if (task === "") return;

  const li = document.createElement("li");
  li.textContent = task;

  // Toggle complete
  li.addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  // Delete button
  const delBtn = document.createElement("button");
  delBtn.textContent = "close";
  delBtn.classList.add("delete-btn");
  delBtn.addEventListener("click", (event) => {
    event.stopPropagation(); // prevent li toggle
    li.remove();
  });

  li.appendChild(delBtn);
  todoList.appendChild(li);

  input.value = "";
}




const display = document.querySelector("#display");
const button = document.querySelector("#button");

button.addEventListener("click", getButton);

function getButton(event) {
    if (event.target.tagName === "BUTTON") {
        const value = event.target.textContent;

        if (value === "=") {
                const expression = display.value
                    .replace(/×/, "*")
                    .replace(/÷/, "/");

                display.value = eval(expression);
        } else {
            display.value += value;
        }
            if (value === "DEL"){
                display.value = display.value.slice(0, -5);
            }
                if(value === "AC"){
                display.value = display.value.slice(-1, -1);
    }
}
}



const delBtn = document.querySelector("#delete");

delBtn.addEventListener("click", eventHandler); 

function eventHandler(targetChild) {
    const target = targetChild.target;
    if (target.matches("button")) {
        target.style.backgroundColor = 'black';
        target.style.color = 'white';
        display.value += " ";
    }
};

const acBtn = document.querySelector("#ac");

acBtn.addEventListener("click", eventHandler); 

function eventHandler(targetChild) {
    const target = targetChild.target;
    if (target.matches("button")) {
        target.style.backgroundColor = 'red';
        target.style.color = 'white';
        display.value += " ";
    }
};

