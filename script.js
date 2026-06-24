let startTime;
let elapsedTime = 0;
let timerInterval;

function timeToString(time){

    let hrs = Math.floor(time / 3600000);
    let mins = Math.floor((time % 3600000) / 60000);
    let secs = Math.floor((time % 60000) / 1000);
    let ms = time % 1000;

    return (
        String(hrs).padStart(2,'0') + ":" +
        String(mins).padStart(2,'0') + ":" +
        String(secs).padStart(2,'0') + ":" +
        String(ms).padStart(3,'0')
    );
}

function print(txt){
    document.getElementById("display").innerHTML = txt;
}

function startTimer(){

    startTime = Date.now() - elapsedTime;

    timerInterval = setInterval(function(){

        elapsedTime = Date.now() - startTime;

        print(timeToString(elapsedTime));

    },10);
}

function pauseTimer(){
    clearInterval(timerInterval);
}

function stopTimer(){

    clearInterval(timerInterval);
    timerInterval = null;

    alert("Final Time: " + timeToString(elapsedTime));
}

function resetTimer(){

    clearInterval(timerInterval);

    print("00:00:00:000");

    elapsedTime = 0;

    document.getElementById("laps").innerHTML = "";
}

function lapTime(){

    let li = document.createElement("li");

    li.innerText = timeToString(elapsedTime);

    document.getElementById("laps").appendChild(li);
}