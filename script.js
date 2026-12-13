//these help us to get the unique IDs of HTML elements 
let taskInput = document.getElementById("taskInput");
let addTask = document.getElementById("addTask");
let taskList = document.getElementById("taskList");
let wish = document.getElementById("encouragement");

let timerDisplay = document.getElementById("TimerDisplay");
let startTimer = document.getElementById("StartTimer");
let pauseTimer = document.getElementById("PauseTimer");
let resetTimer = document.getElementById("ResetTimer");

let timeLeft = 1500;
let timeInterval = null;

let focusMode = document.getElementById("FocusMode");
let shortBreak = document.getElementById("ShortBreak");
let longBreak = document.getElementById("LongBreak");
let selectedDuration = 1500;

//function for adding a new task to the task list
function addNewTask(){
    let task = taskInput.value;
    if(task === ""){
        console.log("You need to enter a task first!");
        return;
    }
    console.log(task);
    let newTask = document.createElement("li");
    taskList.appendChild(newTask);
    let taskCheckBox = document.createElement("input");
    taskCheckBox.type = "checkbox";
    newTask.appendChild(taskCheckBox);
    let taskTest = document.createTextNode(task);
    newTask.appendChild(taskTest);
    taskInput.value="";
    let messages = [
        "Well done :D!",
        "One step at a time!",
        "Be kind to yourself<3",
        "stay hydrated :p",
        "Stay locked in!"
    ];
    let randomIndex = Math.floor(Math.random() * messages.length);
    taskCheckBox.addEventListener("change", function(){
        if(taskCheckBox.checked){
            newTask.classList.add("completed");
            wish.textContent = messages[randomIndex];
        }
        else{
            newTask.classList.remove("completed");
        }
    })
    let deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    newTask.appendChild(deleteButton);
    deleteButton.addEventListener("click", function(){
        newTask.remove();
    })
}
//function to display the running timer
function updateTimerDisplay(){
    let minutes = Math.floor(timeLeft/60);
    let seconds = timeLeft % 60;
    minutes = String(minutes);
    seconds = String(seconds);
    minutes = minutes.padStart(2, "0");
    seconds = seconds.padStart(2, "0");
    timerDisplay.textContent = minutes + ":" + seconds;
}
updateTimerDisplay();

// function to start the count down of the timer
function startCountDown(){
    if(timeInterval === null){
        timeInterval = setInterval(function(){
            timeLeft--;
            updateTimerDisplay();
            if(timeLeft === 0){
                clearInterval(timeInterval);
                timeInterval = null;
            }
        }, 1000);
    }  
}
//function to pause the running timer
function pauseCountDown(){
    if(timeInterval !== null){
        clearInterval(timeInterval);
        timeInterval = null;
    }

}
//function to reset the running timer and to set it back to null
function resetCountDown(){
    clearInterval(timeInterval);
    timeInterval = null;
    timeLeft = selectedDuration;
    updateTimerDisplay();
}

//function to switch to focus mode
function setFocusMode(){
    clearInterval(timeInterval);
    selectedDuration = 1500;
    timeLeft = selectedDuration;
    updateTimerDisplay();
}

//function to start short break session
function setShortBreak(){
    clearInterval(timeInterval);
    selectedDuration = 300;
    timeLeft = selectedDuration;
    updateTimerDisplay();
}

//function to start long break session
function setLongBreak(){
    clearInterval(timeInterval);
    selectedDuration = 900;
    timeLeft = selectedDuration;
    updateTimerDisplay();
}

//functionalities
//what happens when user actually clicks the buttons
addTask.addEventListener("click", addNewTask);
startTimer.addEventListener("click", startCountDown);
pauseTimer.addEventListener("click", pauseCountDown);
resetTimer.addEventListener("click", resetCountDown);
focusMode.addEventListener("click", setFocusMode);
shortBreak.addEventListener("click", setShortBreak);
longBreak.addEventListener("click", setLongBreak);



