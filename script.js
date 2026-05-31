// ==================== ANONYMOUS REPORT JS ==================== //

const sendBtn = document.getElementById("sendReport");
const statusEl = document.getElementById("reportStatus");
const fileInput = document.getElementById("attachment");

// Optional: Show selected file name below input
fileInput.addEventListener("change", () => {
    if (fileInput.files.length > 0) {
        fileInput.style.borderColor = "green";
        fileInput.title = fileInput.files[0].name;
    }
});

sendBtn.addEventListener("click", async () => {

    const topic = document.getElementById("topic").value;
    const message = document.getElementById("message").value.trim();
    const includeHelplines = document.getElementById("includeHelplines").checked;
    const file = fileInput.files[0] || null;

    if (!message) {
        statusEl.textContent = "⚠️ Please describe the incident.";
        statusEl.style.color = "red";
        return;
    }

    statusEl.textContent = "Encrypting & sending...";
    statusEl.style.color = "black";

    // Create form object
    const formData = new FormData();
    formData.append("message", message);
    formData.append("topic", topic);
    formData.append("includeHelplines", includeHelplines);

    if (file) {
        formData.append("attachment", file);
    }

    try {
        // ✅ Send request to server API
        // Replace `/api/report` with your real endpoint
        const response = await fetch("/api/report", {
            method: "POST",
            body: formData
        });

        if (response.ok) {
            statusEl.textContent = "✅ Report submitted anonymously";
            statusEl.style.color = "green";

            // Clear form
            document.getElementById("message").value = "";
            document.getElementById("topic").value = "";
            document.getElementById("includeHelplines").checked = false;
            fileInput.value = "";
        } else {
            statusEl.textContent = "⚠️ Server error";
            statusEl.style.color = "red";
        }
    } catch (error) {
        console.error(error);
        statusEl.textContent = "⚠️ Error submitting report";
        statusEl.style.color = "red";
    }
});



// Toggle additional law cards
document.getElementById("seeMoreBtn").addEventListener("click", () => {
  const hiddenCards = document.querySelectorAll("#awareness-cards .hidden");

  hiddenCards.forEach(card => {
    card.classList.remove("hidden");
  });

  document.getElementById("seeMoreBtn").style.display = "none";
});

// ======================= NGO SEARCH ======================= //
// ======================= NGO SEARCH ======================= //

document.addEventListener("DOMContentLoaded", () => {

    const searchInput = document.getElementById("searchBox");
    const ngoCards = document.querySelectorAll(".ngo-card");
    const viewMoreBtn = document.getElementById("viewMoreBtn");

    // ✅ VIEW MORE
    window.viewMore = function () {
        document.querySelectorAll(".ngo-card.hidden").forEach(card =>
            card.classList.remove("hidden")
        );
        viewMoreBtn.style.display = "none";
    };

    // ✅ SEARCH NGO
    window.searchNGO = function () {
        const value = searchInput.value.toLowerCase();

        ngoCards.forEach(card => {
            const location = card.getAttribute("data-location").toLowerCase();
            const name = card.querySelector("h3").innerText.toLowerCase();

            if (location.includes(value) || name.includes(value)) {
                card.classList.remove("hide");
            } else {
                card.classList.add("hide");
            }
        });
    };

    // ✅ RESET
    window.resetSearch = function () {
        searchInput.value = "";
        ngoCards.forEach(card => card.classList.remove("hide"));
    };

});



/* -----------------------
   Complaint submission
   (paste into home.js)
   ----------------------- */
function generateComplaintId() {
  const rnd = Math.floor(100000 + Math.random() * 900000);
  const ts = Date.now().toString().slice(-4);
  return `SHE${rnd}${ts}`;
}

// Load / Save
function loadReports() {
  return JSON.parse(localStorage.getItem("sheReports") || "[]");
}
function saveReports(reports) {
  localStorage.setItem("sheReports", JSON.stringify(reports));
}

document.addEventListener("DOMContentLoaded", () => {
  const sendBtn = document.getElementById("sendReport");
  const topicEl = document.getElementById("topic");
  const msgEl = document.getElementById("message");
  const includeHelplinesEl = document.getElementById("includeHelplines");
  const attachmentEl = document.getElementById("attachment");
  const statusEl = document.getElementById("reportStatus");

  if (!sendBtn) return;

  sendBtn.addEventListener("click", function (e) {
    e.preventDefault();

    const topic = topicEl.value.trim() || "General";
    const message = msgEl.value.trim();

    if (!message) {
      alert("Please describe the incident before sending.");
      return;
    }

    const complaintId = generateComplaintId();

    const report = {
      id: complaintId,
      topic,
      message,
      includeHelplines: !!includeHelplinesEl.checked,
      attachmentName: attachmentEl.files?.[0]?.name || null,
      status: "Received",
      createdAt: new Date().toISOString()
    };

    const reports = loadReports();
    reports.push(report);
    saveReports(reports);

    alert("✅ Report submitted!\nYour Complaint ID: " + complaintId);

    // ✅ redirect
    window.location.href = "checkStatus.html";
  });
});


const qaPairs = {

  // BASIC
  "what is sheeld": "SHEeld is a women safety platform where you can report incidents anonymously, learn, and get support.",
  "who developed sheeld": "SHEeld is developed to support women by providing a safe space to report incidents, learn, and access help.",
  "how does sheeld work": "SHEeld allows anonymous reporting, offers awareness material, helplines, NGOs, safety products, and a chatbot for guidance.",

  // REPORTING
  "how can i report": "Go to the 'Report' section on the homepage and fill the anonymous form.",
  "is reporting anonymous": "Yes, your identity is not required. You may submit without personal details.",
  "can i check my report status": "Yes. After submitting a complaint, note the complaint ID. Go to ‘Check Complaint Status’ to track it.",
  "where to check complaint status": "Visit the 'Check Complaint Status' page and enter your complaint ID.",

  // SAFETY
  "safety tips": "Stay aware, keep emergency numbers handy, avoid isolated areas, and trust your instincts.",
  "suggest safety items": "You can explore Pepper Spray, GPS trackers, alarms, and self-defense rings in our Shop section.",
  "how can i protect myself": "Stay aware, share location with trusted people, carry emergency tools, and follow your instincts.",
  "what to do in danger": "Call emergency services (112), move to a safe public area, and alert someone you trust immediately.",

  // HELPLINES
  "helpline": "Emergency: 112 • Women Helpline: 1091 • Childline: 1098",
  "emergency number": "For emergencies, call 112.",
  "women helpline number": "Women Helpline: 1091",
  "child helpline": "Childline: 1098",

  // NGOS
  "ngo": "We provide a list of NGOs available in your area through the NGOs section.",
  "how to contact ngo": "You can find contact details of NGOs on the 'NGOs' section.",
  
  // SHOPPING
  "where can i buy safety products": "Visit the Shop section to explore various women safety products.",
  "do you sell pepper spray": "Yes! You can find pepper sprays in the Shop section.",
  "what products you offer": "Pepper spray, safety alarms, GPS trackers, safety rings, perfumes, etc.",

  // AWARENESS
  "what is awareness section": "It contains safety knowledge, preventive measures, laws, and real stories.",

  // ACCOUNT
  "do i need account": "No, reporting does not require an account. Completely anonymous.",
  
  // GENERAL ASSISTANCE
  "hi": "Hello! How can I help you today?",
  "hello": "Hello! How can I help you today?",
  "how are you": "I'm here and ready to help! What do you want to know?",
  "thank you": "You're welcome! Stay safe 💖",
  "who are you": "I'm SHEeld, your digital safety companion.",
  
  // FALLBACK
  "default": "I’m not sure! Try asking about reporting, helplines, NGOs, or safety tips."
};


function getBotReply(userMsg) {
  userMsg = userMsg.toLowerCase();
  return qaPairs[userMsg] ||
    "I'm not sure about that! Try asking about reporting, helplines, NGOs, or safety tips.";
}

document.addEventListener("DOMContentLoaded", () => {

  const toggleBtn = document.getElementById("chat-toggle");
  const chatBox   = document.getElementById("chat-box");
  const sendBtn   = document.getElementById("send-btn");
  const userInput = document.getElementById("user-input");
  const chatMessages = document.getElementById("chat-messages");
  const closeBtn  = document.getElementById("chat-close");

  // ✅ toggle open/close
  toggleBtn.addEventListener("click", () => {
    chatBox.style.display = "flex";
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      chatBox.style.display = "none";
    });
  }

  // ✅ handle sending
  sendBtn.addEventListener("click", sendMessage);
  userInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
  });

  function sendMessage() {
    const text = userInput.value.trim();
    if (!text) return;

    addMessage(text, "user");
    userInput.value = "";

    setTimeout(() => {
      addMessage(getBotReply(text), "bot");
    }, 400);
  }

  // ✅ render message
  function addMessage(text, sender = "bot") {
    const msg = document.createElement("div");
    msg.classList.add("message", sender === "user" ? "user-message" : "bot-message");
    msg.textContent = text;
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

});
