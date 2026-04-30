let hour = 0;
let min = 0;
let sec = 0;
let ms = 0;

let interval = null;

function updateDisplay() {
    $('#watch').text(`${hour} : ${min} : ${sec} : ${ms}`)
}

function setButtons(state) {
    if (state === 'initial') {
        $('.start').prop('disabled', false);
        $('.stop').prop('disabled', true);
        $('.reset').prop('disabled', true);
    }
    if (state === 'running') {
        $('.start').prop('disabled', true);
        $('.stop').prop('disabled', false);
        $('.reset').prop('disabled', true);
    }
    if (state === 'stopped') {
        $('.start').prop('disabled', false);
        $('.stop').prop('disabled', true);
        $('.reset').prop('disabled', false);
    }
}
function start() {
    if (interval) return;
    interval = setInterval(() => {
        ms ++;
        if (ms === 10) {
            ms = 0;
            sec++;
        }
        if(sec === 60) {
            sec = 0;
            min++;
        }
        if (min === 60) {
            min = 0;
            hour++;
        }
        updateDisplay(); 
       }, 100);
    setButtons('running');
}

function stop() {
    clearInterval(interval);
    interval = null;
    setButtons('stopped');
}

function reset() {
    clearInterval(interval);
    hour = 0;
    min = 0;
    sec = 0;
    ms = 0;
    $(`#watch`).text(`0 : 0 : 0 : 0`);
    updateDisplay();
    setButtons('initial');
}

$(function() {
    setButtons('initial');
    $('.start').click(function() {
        start();
    });
    $('.stop').click(function() {
        stop();
    });
    $('.reset').click(function() {
        reset();
    });
});