// script.js — Campus Compass Offline Chatbot with Voice-to-Text
import { knowledgeBase } from "./data.js";

const prompt = document.querySelector("#prompt");
const chatContainer = document.querySelector(".chat-container");
const submitBtn = document.querySelector("#submit");
const micBtn = document.querySelector("#mic");

// helper: add message to chat container
function createChatBox(html, classes){
  const div = document.createElement("div");
  div.innerHTML = html;
  div.className = classes;
  return div;
}

// startup welcome
function addWelcome(){
  const html = `
    <img src="ai.png" alt="AI" class="chat-avatar left" />
    <div class="ai-chat-area">Hi! I'm Campus Compass. Ask me about admissions, library rules, hostels, exams, placements, or campus facilities. Try: "library timing" or "M.Tech eligibility".</div>
  `;
  chatContainer.appendChild(createChatBox(html, "ai-chat-box"));
  chatContainer.scrollTop = chatContainer.scrollHeight;
}
addWelcome();

/* -----------------------
   Keyword Matching Search (improved)
------------------------*/
function findBestMatch(query){
  query = query.toLowerCase();
  // simple normalization
  const tokens = query.split(/\W+/).filter(Boolean);
  let best = null;
  let bestScore = 0;

  for (const item of knowledgeBase){
    // score keywords found
    let score = 0;
    for (const kw of item.keywords){
      // if keyword is multi-word, check full phrase
      if (kw.includes(" ")){
        if (query.includes(kw)) score += 2;
      } else {
        if (tokens.includes(kw.toLowerCase())) score += 1;
      }
    }
    // small fuzzy: check if topic words appear
    const topicTokens = (item.topic || "").split(/[_-]/);
    for (const t of topicTokens){
      if (tokens.includes(t)) score += 0.5;
    }

    if (score > bestScore){
      bestScore = score;
      best = item;
    }
  }

  // require at least some matches
  if (bestScore >= 1) return best;
  return null;
}

/* -----------------------
   Chat UI & Responses
------------------------*/
function handlechatResponse(message){
  if (!message || !message.trim()) return;
  // user bubble
  const userHtml = `
    <img src="user.png" alt="User" class="chat-avatar right" />
    <div class="user-chat-area">${escapeHtml(message)}</div>
  `;
  chatContainer.appendChild(createChatBox(userHtml, "user-chat-box"));
  chatContainer.scrollTop = chatContainer.scrollHeight;
  prompt.value = "";

  // loading bubble (replace later)
  const loadingHtml = `
    <img src="ai.png" alt="AI" class="chat-avatar left" />
    <div class="ai-chat-area"><img src="loading.gif" alt="loading" width="40" /></div>
  `;
  const loadingBox = createChatBox(loadingHtml, "ai-chat-box");
  chatContainer.appendChild(loadingBox);
  chatContainer.scrollTop = chatContainer.scrollHeight;

  // simulate thinking then replace
  setTimeout(() => {
    const result = findBestMatch(message);
    const reply = result ? result.answer : "Sorry — I couldn't find exact info. Try asking 'library fine' or 'B.Tech fees' or 'M.Tech eligibility'.";
    loadingBox.querySelector(".ai-chat-area").innerHTML = reply;
    chatContainer.scrollTop = chatContainer.scrollHeight;
  }, 500);
}

function generateResponse(message){ handlechatResponse(message); }

// small helper to avoid injection
function escapeHtml(str){
  return String(str).replace(/[&<>"']/g, (s) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
}

/* -----------------------
   Events
------------------------*/
prompt.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handlechatResponse(prompt.value);
});

submitBtn.addEventListener("click", () => handlechatResponse(prompt.value));

/* -----------------------
   Voice-to-Text (browser)
------------------------*/
if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window){
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SpeechRecognition();

  recognition.continuous = false;
  recognition.lang = "en-IN";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  micBtn.addEventListener("click", () => {
    if (micBtn.classList.contains("active")) {
      recognition.stop();
      micBtn.classList.remove("active");
    } else {
      recognition.start();
      micBtn.classList.add("active");
    }
  });

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    prompt.value = transcript;
    handlechatResponse(transcript);
    micBtn.classList.remove("active");
  };

  recognition.onerror = (e) => {
    console.error("Voice recognition error:", e.error);
    micBtn.classList.remove("active");
  };

  recognition.onend = () => micBtn.classList.remove("active");
} else {
  console.warn("Speech Recognition not supported in this browser.");
  if (micBtn) micBtn.style.display = "none";
}

console.log("📘 Campus Compass Chatbot Loaded Successfully!");
