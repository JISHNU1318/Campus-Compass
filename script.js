/* =========================================================
   🌙 CAMPUS COMPASS DARK THEME — Unified Dashboard + Chatbot
   ========================================================= */
@import url('https://fonts.googleapis.com/css2?family=League+Spartan:wght@400;600;700&display=swap');

/* 🌈 Base Reset */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'League Spartan', sans-serif;
}

body {
  width: 100%;
  height: 100vh;
  background: radial-gradient(circle at top left, #0b0b1a, #1a1040, #090920);
  color: #e5e5ff;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  position: relative;
}

/* 🫧 Animated Background Blobs */
.bg-blobs {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  overflow: hidden;
  filter: blur(120px);
  opacity: 0.3;
}

.blob {
  position: absolute;
  border-radius: 50%;
  animation: blobMove 12s infinite alternate ease-in-out;
}

.blob1 {
  width: 400px;
  height: 400px;
  background: #6a5cff;
  top: -100px;
  left: -80px;
}
.blob2 {
  width: 350px;
  height: 350px;
  background: #ff6f91;
  bottom: -100px;
  right: 60px;
  animation-delay: 2s;
}
.blob3 {
  width: 300px;
  height: 300px;
  background: #20e3b2;
  top: 45%;
  left: 60%;
  animation-delay: 4s;
}

@keyframes blobMove {
  0% {
    transform: translate(0, 0) scale(1);
  }
  100% {
    transform: translate(50px, -30px) scale(1.2);
  }
}

/* 🎓 Common Containers */
.chat-wrapper,
.dashboard-wrapper {
  width: 85%;
  max-width: 950px;
  height: 90vh;
  background: rgba(20, 15, 45, 0.85);
  border-radius: 25px;
  backdrop-filter: blur(18px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 0 25px rgba(80, 70, 255, 0.15),
    inset 0 0 30px rgba(255, 255, 255, 0.05);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* 🧠 Headers */
.chat-header,
.dashboard-header {
  background: linear-gradient(90deg, #1b1464, #3d2b9b, #5b3dcf);
  color: #f0eefe;
  padding: 18px 24px;
  text-align: center;
  font-size: 1.5rem;
  letter-spacing: 0.5px;
  position: relative;
  font-weight: 700;
  box-shadow: 0 0 15px rgba(120, 100, 255, 0.4);
}

.nav-links {
  position: absolute;
  left: 20px;
  top: 18px;
}

.nav-links a {
  color: #d0caff;
  text-decoration: none;
  margin-right: 15px;
  font-size: 0.95rem;
  transition: 0.3s;
}
.nav-links a:hover {
  color: #ffffff;
  text-shadow: 0 0 10px #a38bff;
}

.back-btn {
  position: absolute;
  right: 20px;
  top: 14px;
  padding: 6px 14px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  border-radius: 12px;
  cursor: pointer;
  transition: 0.3s;
}
.back-btn:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: scale(1.05);
}

/* 💬 Chat Section */
.chat-container {
  flex: 1;
  padding: 25px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  overflow-y: auto;
  background: rgba(0, 0, 0, 0.15);
  scroll-behavior: smooth;
}

.chat-container::-webkit-scrollbar {
  width: 6px;
}
.chat-container::-webkit-scrollbar-thumb {
  background: linear-gradient(#7a6cff, #c9a8ff);
  border-radius: 10px;
}

/* ✉️ Chat Messages */
.user-chat-box,
.ai-chat-box {
  display: flex;
  align-items: flex-end;
  gap: 12px;
  position: relative;
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.4s ease forwards;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.user-chat-box {
  justify-content: flex-end;
}
.ai-chat-box {
  justify-content: flex-start;
}

.user-chat-area,
.ai-chat-area {
  padding: 15px 20px;
  max-width: 70%;
  line-height: 1.4;
  border-radius: 20px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
}

.user-chat-area {
  background: linear-gradient(145deg, #4a3cff, #8a7fff);
  color: #fff;
  border-radius: 20px 20px 0 20px;
}
.ai-chat-area {
  background: rgba(40, 35, 85, 0.85);
  border: 1px solid rgba(180, 160, 255, 0.15);
  color: #e2e2ff;
  border-radius: 20px 20px 20px 0;
}

/* 👤 Avatars */
.chat-avatar {
  width: 45px;
  height: 45px;
  border-radius: 50%;
  box-shadow: 0 0 12px rgba(100, 100, 255, 0.2);
}

/* 💭 Prompt Area */
.prompt-area {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 18px;
  background: rgba(10, 10, 25, 0.7);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  gap: 10px;
}

.prompt-area input {
  flex: 1;
  padding: 14px 20px;
  border-radius: 50px;
  border: 2px solid transparent;
  background: rgba(255, 255, 255, 0.08);
  font-size: 16px;
  color: #e0e0ff;
  outline: none;
  transition: 0.3s;
}
.prompt-area input:focus {
  border-color: #8a7fff;
  background: rgba(255, 255, 255, 0.15);
}

/* 🚀 Buttons */
.prompt-area button {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  border: none;
  cursor: pointer;
  color: #fff;
  font-size: 22px;
  transition: 0.3s;
}

#submit {
  background: linear-gradient(145deg, #6a5cff, #a58cff);
  box-shadow: 0 0 15px rgba(130, 110, 255, 0.4);
}
#submit:hover {
  transform: scale(1.1);
  background: linear-gradient(145deg, #7a6cff, #bfa0ff);
}

#mic {
  background: linear-gradient(145deg, #ff5f6d, #ffc371);
  box-shadow: 0 0 15px rgba(255, 130, 0, 0.5);
}
#mic:hover {
  transform: scale(1.1);
  background: linear-gradient(145deg, #ff7e5f, #feb47b);
}
#mic.active {
  background: linear-gradient(145deg, #ff2d55, #ff6b81);
  box-shadow: 0 0 30px rgba(255, 90, 90, 0.9);
  animation: micPulse 1s infinite alternate;
}

@keyframes micPulse {
  0% {
    transform: scale(1);
    box-shadow: 0 0 20px rgba(255, 90, 90, 0.7);
  }
  100% {
    transform: scale(1.1);
    box-shadow: 0 0 35px rgba(255, 90, 90, 1);
  }
}

/* 🧾 Dashboard Cards */
.dashboard-cards {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
  gap: 20px;
  padding: 25px;
}

.card {
  background: rgba(30, 25, 70, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 20px;
  color: #e8e6ff;
  box-shadow: 0 0 20px rgba(60, 60, 255, 0.1);
  transition: 0.3s;
}
.card:hover {
  transform: translateY(-3px);
  box-shadow: 0 0 25px rgba(100, 80, 255, 0.3);
}
.card h2 {
  color: #c9b7ff;
  margin-bottom: 10px;
}
.card p,
.card ul {
  color: #dcd9ff;
  font-size: 0.95rem;
}
.card ul {
  list-style: none;
  margin-top: 5px;
}
.card li {
  margin-bottom: 5px;
}

/* Quick Action Buttons */
.card button {
  background: linear-gradient(145deg, #4a3cff, #8a7fff);
  border: none;
  padding: 10px 15px;
  border-radius: 30px;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
  margin-top: 8px;
  transition: 0.3s;
}
.card button:hover {
  background: linear-gradient(145deg, #6a5cff, #b79aff);
  transform: scale(1.05);
}

/* Responsive */
@media (max-width: 700px) {
  .chat-wrapper,
  .dashboard-wrapper {
    width: 95%;
    height: 95vh;
  }
  .user-chat-area,
  .ai-chat-area {
    max-width: 80%;
  }
  .nav-links {
    display: none;
  }
}
