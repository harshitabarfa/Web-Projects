document.addEventListener('DOMContentLoaded', () =>{
    let timer = document.getElementById('timer');
    let input = document.getElementById('input');
    let btn = document.getElementById('btn');

    let timeLeft = 0;
    let countdownInterval;

    btn.addEventListener('click',() => {
        let totalSeconds = parseInt(input.value);
        if (isNaN(totalSeconds) || totalSeconds <= 0) {
            alert('Please enter a valid number of seconds !')
            return;
        }
        timeLeft = totalSeconds;
        clearInterval(countdownInterval);
        updateDisplay();
        countdownInterval = setInterval(updateTimer, 1000);
    });

    function updateTimer(){
        if (timeLeft <= 0) {
            clearInterval(countdownInterval);
            timer.textContent = "Time's up!";
            return;
        }
        timeLeft -= 1;
        updateDisplay();
    }

    function updateDisplay(){
        let hours = Math.floor(timeLeft / 3600);
        let minutes = Math.floor((timeLeft % 3600) / 60);
        let seconds = timeLeft % 60;
        timer.textContent = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
    }
});