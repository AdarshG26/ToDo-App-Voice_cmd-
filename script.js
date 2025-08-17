const taskList = []
const listElements = document.getElementById("list")
const statusText = document.getElementById("status")

// Speech Recognition
const SpeechRecognition = window.SpeechRecognition
const recognition = new SpeechRecognition()

recognition.continuous = false
recognition.lang = 'en-US'

recognition.onresult = (event)=>{
    const transcript = event.results[0][0].transcript.toLowerCase()
    statusText.innerText = `Heard: "${transcript}"`

    if(transcript.startsWith("new task")){
        const taskText = transcript.replace("new task", "").trim()
        if(taskText){
            addTask(taskText)
        }
    }
    else if(transcript.startsWith("delete task")){
        const taskNum = parseInt(transcript.split(" ")[2] - 1)
        if(!isNaN(taskNum)){
            deleteTask(taskNum)
        }
    }
    else if(transcript.startsWith("mark task")){
       const taskNum = parseInt(transcript.split(" ")[2] - 1)
        if(!isNaN(taskNum)){
            markTask(taskNum)
        }
    }
}

const addTask = (task)=> {
    taskList.push({
        text: task,
        done: false
    })
    renderTasks();
}

const deleteTask = (num)=> {
    if(taskList[num]){
        taskList.splice(num, 1)
        renderTasks()
    }
}

const markTask = (num)=> {
    if(taskList[num]){
        taskList[num].done = true
        renderTasks()
    }
}

const renderTasks = ()=> {
    listElements.innerHTML = ""
    taskList.forEach((task, idx)=>{
        const li = document.createElement("li")
        li.innerText = `${idx+1}. ${task.text} ${task.done ? "✅":""}`
        listElements.appendChild(li)
    })
}

const startVoice = ()=> {
    statusText.innerText = "Listening..."
    recognition.start()
}

document.getElementById("btn").addEventListener("click", startVoice)
 