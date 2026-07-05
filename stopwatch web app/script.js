let seconds = 0;
let minutes = 0;
let hours = 0;

let timer;

function updateDisplay() {

    let h = String(hours).padStart(2, '0');
    let m = String(minutes).padStart(2, '0');
    let s = String(seconds).padStart(2, '0');

    document.getElementById("display").innerHTML =
        h + " : " + m + " : " + s;
}

function stopwatch() {

    seconds++;

    if (seconds >= 60) {
        seconds = 0;
        minutes++;
    }

    if (minutes >= 60) {
        minutes = 0;
        hours++;
    }

    updateDisplay();
}

function startTimer() {

    clearInterval(timer);

    timer = setInterval(stopwatch, 1000);
}

function pauseTimer() {

    clearInterval(timer);
}

function resetTimer() {

    clearInterval(timer);

    seconds = 0;
    minutes = 0;
    hours = 0;

    updateDisplay();
}

function lapTime() {

    let lap = document.createElement("li");

    lap.innerHTML =
        document.getElementById("display").innerHTML;

    document.getElementById("laps").appendChild(lap);
}