
// ===== J.A.R.V.I.S. SPEECH RECOGNITION =====

const SR =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;

const micBtn = document.getElementById("mic-btn");
const languageSelect = document.getElementById("language");

let rec = null;
let selectedLanguage = "english";

if (SR && micBtn) {

  rec = new SR();

  rec.continuous = false;
  rec.interimResults = false;

  // Speech recognition result
  rec.onresult = (e) => {
    const t = e.results[0][0].transcript;

    add("YOU: " + t, "user");
    askGemini(t);
  };

  // Microphone error
  rec.onerror = (e) => {
    add("Microphone error: " + e.error, "error");
  };

  // Recognition stopped
  rec.onend = () => {
    micBtn.innerText = "🎙️";
  };

  // Language selection
  if (languageSelect) {
    languageSelect.addEventListener("change", (e) => {
      selectedLanguage = e.target.value;
    });
  }

  // Microphone button
  micBtn.onclick = () => {
    try {

      rec.lang =
        selectedLanguage === "telugu"
          ? "te-IN"
          : "en-IN";

      rec.start();

      micBtn.innerText = "LISTENING...";

    } catch (e) {
      console.log("Speech recognition error:", e);
    }
  };

} else if (micBtn) {

  micBtn.disabled = true;
  micBtn.innerText = "Voice unsupported";

}

// ===== END SPEECH RECOGNITION =====
