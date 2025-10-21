const button = document.getElementById('addTask')
const inTask = document.getElementById('inTask').value
const taskList = document.getElementById('task-list')


let myTask = []


function addTask() {

      myTask.push({
        task:inTask.value,
        finish: false
    })    

    input.value = ''

    showTask()

}


function showTask() {
    let newLi = ''

    myTask.forEach((item, index) => {
        newLi = newLi + 
        `
         <li class="task ${item.finish && "done"}">
                <p>${item.task}</p>
         </li>

        `
    })

}


button.addEventListener('click', addTask)


















