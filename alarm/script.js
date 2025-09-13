let alarmTime = null;
let alarmTimeout = null;

const alarmInput = document.getElementById("alarmTime");
const alarmSound = document.getElementById("alarmSound");
const status = document.getElementById("status");

document.getElementById("setButton").addEventListener("click", () => {
  const time = alarmInput.value;
  if (!time) {
    alert("Please select a time.");
    return;
  }

  alarmTime = time;
  status.textContent = "⏰ Alarm set for " + time;

  checkAlarm();
});

document.getElementById("stopButton").addEventListener("click", () => {
  alarmSound.pause();
  alarmSound.currentTime = 0;
  clearInterval(alarmTimeout);
  status.textContent = "🚫 Alarm stopped.";
});

function checkAlarm() {
  alarmTimeout = setInterval(() => {
    const now = new Date();
    const currentTime = now.toTimeString().slice(0, 5); // HH:MM

    if (currentTime === alarmTime) {
      alarmSound.play();
      status.textContent = "🔔 Alarm ringing!";
      clearInterval(alarmTimeout);
    }
  }, 1000);
}
