// 🧭 Dashboard Interactions for Campus Compass
const greetingEl = document.getElementById("greeting");
const userName = "Jishnu";

// Time-based Greeting
const hour = new Date().getHours();
if (hour < 12) greetingEl.textContent = `🌅 Good Morning, ${userName}!`;
else if (hour < 18) greetingEl.textContent = `🌞 Good Afternoon, ${userName}!`;
else greetingEl.textContent = `🌙 Good Evening, ${userName}!`;

// Countdown
const countdownBtn = document.getElementById("countdown-btn");
const countdownEl = document.getElementById("countdown");

countdownBtn.addEventListener("click", () => {
  const examDate = new Date(document.getElementById("exam-date").textContent + " " + document.getElementById("exam-time").textContent).getTime();
  const interval = setInterval(() => {
    const now = Date.now();
    const diff = examDate - now;
    if (diff <= 0) {
      clearInterval(interval);
      countdownEl.textContent = "🎉 Exam Day is Here! Good Luck!";
      return;
    }
    const days = Math.floor(diff / (1000*60*60*24));
    const hours = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
    const minutes = Math.floor((diff % (1000*60*60)) / (1000*60));
    const seconds = Math.floor((diff % (1000*60)) / 1000);
    countdownEl.textContent = `⏳ ${days}d ${hours}h ${minutes}m ${seconds}s remaining`;
  }, 1000);
});

// Quick actions
document.getElementById("open-chatbot").addEventListener("click", () => {
  window.location.href = "chatbot.html";
});
document.getElementById("notes-btn").addEventListener("click", () => alert("Notes feature coming soon!"));
document.getElementById("attendance-btn").addEventListener("click", () => alert("Attendance feature coming soon!"));

// keyboard shortcut: press 'c' to open chatbot
document.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() === "c") {
    window.location.href = "chatbot.html";
  }
});
