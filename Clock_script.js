// =========================================================
// DIGITAL ALARM CLOCK
// =========================================================


// =========================================================
// ELEMENTS
// =========================================================

const timeDisplay =
    document.getElementById("time");

const periodDisplay =
    document.getElementById("period");

const dayNameDisplay =
    document.getElementById("dayName");

const dateDisplay =
    document.getElementById("date");


const alarmTime =
    document.getElementById("alarmTime");

const setAlarmButton =
    document.getElementById("setAlarm");

const clearAlarmButton =
    document.getElementById("clearAlarm");

const stopAlarmButton =
    document.getElementById("stopAlarm");


const alarmSound =
    document.getElementById("alarmSound");


const alarmStatus =
    document.getElementById("alarmStatus");

const alarmMessage =
    document.getElementById("alarmMessage");


const alarmIndicator =
    document.getElementById("alarmIndicator");

const alarmIndicatorText =
    document.getElementById(
        "alarmIndicatorText"
    );


// =========================================================
// VARIABLES
// =========================================================

let alarmSet = false;

let isRinging = false;

let lastTriggeredTime = null;


// =========================================================
// START CLOCK
// =========================================================

updateClock();


// =========================================================
// UPDATE CLOCK
// =========================================================

function updateClock() {

    const now = new Date();


    // -----------------------------------------------------
    // HOURS
    // -----------------------------------------------------

    let hours =
        now.getHours();


    const period =
        hours >= 12
            ? "PM"
            : "AM";


    hours =
        hours % 12;


    if (hours === 0) {

        hours = 12;
    }


    // -----------------------------------------------------
    // MINUTES
    // -----------------------------------------------------

    const minutes =
        String(
            now.getMinutes()
        ).padStart(2, "0");


    // -----------------------------------------------------
    // SECONDS
    // -----------------------------------------------------

    const seconds =
        String(
            now.getSeconds()
        ).padStart(2, "0");


    // -----------------------------------------------------
    // DISPLAY TIME
    // -----------------------------------------------------

    timeDisplay.innerHTML =

        String(hours).padStart(2, "0") +

        '<span class="colon">:</span>' +

        minutes +

        '<span class="colon">:</span>' +

        seconds;


    // -----------------------------------------------------
    // AM / PM
    // -----------------------------------------------------

    periodDisplay.textContent =
        period;


    // -----------------------------------------------------
    // DAY
    // -----------------------------------------------------

    const dayName =
        now.toLocaleDateString(
            "en-US",
            {
                weekday: "long"
            }
        ).toUpperCase();


    dayNameDisplay.textContent =
        dayName;


    // -----------------------------------------------------
    // DATE
    // -----------------------------------------------------

    const month =
        now.toLocaleDateString(
            "en-US",
            {
                month: "short"
            }
        ).toUpperCase();


    const day =
        String(
            now.getDate()
        ).padStart(2, "0");


    const year =
        now.getFullYear();


    dateDisplay.textContent =
        `${day} ${month} ${year}`;


    // -----------------------------------------------------
    // CHECK ALARM
    // -----------------------------------------------------

    checkAlarm(now);


    // -----------------------------------------------------
    // RUN AGAIN
    // -----------------------------------------------------

    setTimeout(
        updateClock,
        250
    );
}


// =========================================================
// SET ALARM
// =========================================================

setAlarmButton.addEventListener(
    "click",
    setAlarm
);


function setAlarm() {

    if (!alarmTime.value) {

        alarmMessage.textContent =
            "Choose an alarm time first.";

        return;
    }


    // Enable alarm
    alarmSet = true;

    isRinging = false;

    lastTriggeredTime = null;


    // Stop any existing audio
    alarmSound.pause();

    alarmSound.currentTime = 0;


    // Prepare audio
    alarmSound.load();


    // Format selected time
    const formatted =
        formatAlarmTime(
            alarmTime.value
        );


    // Update interface
    alarmStatus.textContent =
        "ON";


    alarmIndicatorText.textContent =
        `Alarm ${formatted}`;


    alarmMessage.textContent =
        `Alarm set for ${formatted}.`;


    alarmIndicator.classList.add(
        "alarm-active"
    );
}


// =========================================================
// CLEAR ALARM
// =========================================================

clearAlarmButton.addEventListener(
    "click",
    clearAlarm
);


function clearAlarm() {

    // Disable alarm
    alarmSet = false;

    isRinging = false;

    lastTriggeredTime = null;


    // Stop sound
    alarmSound.pause();

    alarmSound.currentTime = 0;


    // Remove ringing state
    document.body.classList.remove(
        "ringing"
    );


    // Hide stop button
    stopAlarmButton.classList.remove(
        "visible"
    );


    // Update interface
    alarmStatus.textContent =
        "OFF";


    alarmIndicatorText.textContent =
        "No alarm";


    alarmMessage.textContent =
        "";


    alarmIndicator.classList.remove(
        "alarm-active"
    );


    // Clear input
    alarmTime.value = "";
}


// =========================================================
// CHECK ALARM
// =========================================================

function checkAlarm(now) {

    if (
        !alarmSet ||
        !alarmTime.value ||
        isRinging
    ) {

        return;
    }


    // Current 24-hour time
    const currentHours =
        String(
            now.getHours()
        ).padStart(2, "0");


    const currentMinutes =
        String(
            now.getMinutes()
        ).padStart(2, "0");


    const currentTime =
        `${currentHours}:${currentMinutes}`;


    // Trigger only once
    if (
        currentTime === alarmTime.value &&
        lastTriggeredTime !== currentTime
    ) {

        lastTriggeredTime =
            currentTime;


        startAlarm();
    }
}


// =========================================================
// START ALARM
// =========================================================

function startAlarm() {

    isRinging = true;


    // Visual state
    document.body.classList.add(
        "ringing"
    );


    // Show stop button
    stopAlarmButton.classList.add(
        "visible"
    );


    // Update status
    alarmStatus.textContent =
        "RINGING";


    alarmIndicatorText.textContent =
        "Alarm ringing";


    alarmMessage.textContent =
        "Alarm is ringing.";


    // Start audio
    alarmSound.currentTime = 0;


    const playPromise =
        alarmSound.play();


    // Catch browser/audio errors
    if (
        playPromise !== undefined
    ) {

        playPromise.catch(
            function (error) {

                console.error(
                    "Alarm audio error:",
                    error
                );


                alarmMessage.textContent =
                    "Alarm triggered — audio could not play.";
            }
        );
    }
}


// =========================================================
// STOP ALARM
// =========================================================

stopAlarmButton.addEventListener(
    "click",
    stopAlarm
);


function stopAlarm() {

    // Stop sound
    alarmSound.pause();

    alarmSound.currentTime = 0;


    // Stop ringing
    isRinging = false;


    document.body.classList.remove(
        "ringing"
    );


    // Hide stop button
    stopAlarmButton.classList.remove(
        "visible"
    );


    // Keep alarm enabled
    if (alarmSet) {

        alarmStatus.textContent =
            "ON";


        alarmIndicatorText.textContent =
            `Alarm ${formatAlarmTime(
                alarmTime.value
            )}`;


        alarmMessage.textContent =
            "Alarm stopped.";
    }
}


// =========================================================
// FORMAT ALARM TIME
// =========================================================

function formatAlarmTime(
    timeString
) {

    const [
        hoursString,
        minutes
    ] =
        timeString.split(":");


    let hours =
        Number(hoursString);


    const period =
        hours >= 12
            ? "PM"
            : "AM";


    hours =
        hours % 12;


    if (hours === 0) {

        hours = 12;
    }


    return `${hours}:${minutes} ${period}`;
}