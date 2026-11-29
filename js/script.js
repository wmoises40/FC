const soundToggle = document.getElementById("soundToggle");
const soundLabel = document.getElementById("soundLabel");
const modal = document.getElementById("letterModal");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
let soundEnabled = true;
let audioContext;

const letters = {
  one: {
    title: "First cute letter",
    body: "Hello princess, this is one of the first letters that I will write here for you, I know you love letters and stuff so here is the first one, is not much but I just want you to know that I do my best for you, I love you like million billion, universe size and I hope you love me the same way I do, will continue with the next letter."
  },
  two: {
    title: "Second interesting letter",
    body: "In this letter I want to mention the things that I love about you. I like a lot how smart you are and the things that you have achieved recently in your life, I am super proud of it. I also like a lot your personality because it makes me feel super good when you say nice things to me and finnally, I love your body too, it is super sexy and I hope I can see it with my own eyes one day."
  },
  three: {
    title: "Third meaningful letter",
    body: "And finnally the third letter, here I want to say thank you for all the good moments that we had, maybe we also had some bad ones but those are just important because we learned things about us that just makes us a better couple. I hope yo can stay by my side for a long time and we can see each other in the future in Canada, lets pray for it."
  }
};

function playTone(kind = "soft") {
  if (!soundEnabled) return;
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audioContext.state === "suspended") audioContext.resume();
    const now = audioContext.currentTime;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(kind === "open" ? 660 : 520, now);
    oscillator.frequency.exponentialRampToValueAtTime(kind === "open" ? 880 : 680, now + 0.11);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.055, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    oscillator.start(now);
    oscillator.stop(now + 0.23);
  } catch (error) {
    // Sound is an enhancement; the site remains fully usable if audio is unavailable.
  }
}

soundToggle.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  soundToggle.classList.toggle("muted", !soundEnabled);
  soundToggle.setAttribute("aria-pressed", String(soundEnabled));
  soundLabel.textContent = soundEnabled ? "Sound on" : "Sound off";
  if (soundEnabled) playTone("open");
});

document.querySelectorAll("[data-sound]").forEach((element) => {
  element.addEventListener("click", () => playTone("soft"));
});

document.querySelectorAll("[data-letter]").forEach((button) => {
  button.addEventListener("click", () => {
    const letter = letters[button.dataset.letter];
    if (!letter) return;
    modalTitle.textContent = letter.title;
    modalBody.textContent = letter.body;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    playTone("open");
  });
});

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
modal.querySelectorAll("[data-close]").forEach((element) => element.addEventListener("click", closeModal));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
});

document.querySelectorAll("[data-photo]").forEach((button) => {
  button.addEventListener("click", () => {
    playTone("soft");
    const note = button.querySelector(".photo-note");
    if (note) {
      const original = note.textContent;
      note.textContent = "replace with your photo";
      window.setTimeout(() => { note.textContent = original; }, 1100);
    }
  });
});

document.getElementById("year").textContent = new Date().getFullYear();