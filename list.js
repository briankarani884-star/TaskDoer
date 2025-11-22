const task = document.getElementById('task');
const btn = document.getElementById('btn');
const dis = document.getElementById('dis');

btn.addEventListener('click', () => {
    let taskValue = task.value.trim();
    
    if (taskValue === "") {
        alert("No task found!!");
        return;
    }

    const list = document.createElement('h3');

    list.textContent = taskValue;

    const xbtn = document.createElement("button");

    xbtn.textContent = "X";
    xbtn.className = "xbtn";

    xbtn.addEventListener("click", () => {
        dis.removeChild(list);
    });
    list.appendChild(xbtn);
    dis.appendChild(list);
    task.value ="";

});