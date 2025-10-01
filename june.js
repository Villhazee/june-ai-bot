//ask
const questions = [
 "Hai",
  "Apa kabar?",
  "Sudah makan?",
  "Dimana?",
  "Lagi apa?",
  "Kenapa?",
  "Kapan?",
  "Siapa?",
  "Boleh tahu?",
  "Serius?",
  "Benar?",
  "Oke",
  "Siap",
  "Makasih",
  "Sama-sama",
  "Besok?",
  "Hari ini?",
  "Nanti?",
  "Kenapa ya?",
  "Boleh dong",
  "Suka ini?",
  "Tidak suka?",
  "Gimana?",
  "Coba lagi",
  "Sekarang?",
  "Tunggu dulu",
  "Ayo gas",
  "Lanjut",
  "Sudah siap?",
  "Mantap!",
  "Keren",
  "Oke sip",
  "Sip",
  "Hmm",
  "Eh",
  "Oh gitu",
  "Wow",
  "Asik",
  "Lanjut yuk"
];

// ==========================
// VARIABEL UTAMA
// ==========================
let currentIndex = 0;
let isPaused = false;
let lastPrompt = null;

// ==========================
// HELPER: Set Value Native
// ==========================
function setNativeValue(element, value) {
  const valueSetter = Object.getOwnPropertyDescriptor(element, 'value')?.set;
  const prototype = Object.getPrototypeOf(element);
  const prototypeValueSetter = Object.getOwnPropertyDescriptor(prototype, 'value')?.set;

  if (prototypeValueSetter && valueSetter !== prototypeValueSetter) {
    prototypeValueSetter.call(element, value);
  } else if (valueSetter) {
    valueSetter.call(element, value);
  }
}

// ==========================
// FUNGSI: Kirim pertanyaan
// ==========================
async function askQuestion(question) {
  const textarea = document.querySelector("textarea");
  const submitBtn = document.querySelector("button[aria-label='submit']");

  if (!textarea || !submitBtn) {
    console.log("❌ Tidak menemukan textarea atau tombol submit");
    return;
  }

  lastPrompt = question;
  setNativeValue(textarea, question);
  textarea.dispatchEvent(new Event("input", { bubbles: true }));

  setTimeout(() => {
    if (!submitBtn.disabled) {
      submitBtn.click();
      console.log("✅ Pertanyaan dikirim:", question);
    } else {
      console.log("❌ Tombol submit masih disable");
    }
  }, 300);
}

// ==========================
// FUNGSI: Lanjut pertanyaan
// ==========================
function nextQuestion() {
  if (isPaused) return;
  if (currentIndex >= questions.length) {
    console.log("🎉 Semua pertanyaan sudah selesai!");
    return;
  }

  const q = questions[currentIndex++];
  askQuestion(q);
}

// ==========================
// OBSERVER: Tunggu jawaban selesai
// ==========================
const answerObserver = new MutationObserver(() => {
  const submitBtn = document.querySelector("button[aria-label='submit']");
  if (submitBtn && !submitBtn.disabled && !isPaused && lastPrompt) {
    console.log(" Jawaban selesai, lanjut pertanyaan berikutnya...");
    setTimeout(nextQuestion, 6000); // jeda biar natural
    lastPrompt = null; // reset state
  }
});
answerObserver.observe(document.body, { childList: true, subtree: true });

// ==========================
// DETEKSI ERROR LIMIT
// ==========================
const errorObserver = new MutationObserver(() => {
  const errorBox = document.querySelector(".text-glowingBrakeDisc");
  if (errorBox && errorBox.textContent.includes("usage limit")) {
    console.log("⏸️ Limit tercapai, pause otomatis...");
    isPaused = true;
  }
});
errorObserver.observe(document.body, { childList: true, subtree: true });

// ==========================
// HOOK RETRY
// ==========================
document.body.addEventListener("click", async (e) => {
  const btn = e.target.closest("button");
  if (btn && btn.textContent.includes("Retry")) {
    console.log("🔄 Retry ditekan...");
    if (isPaused && lastPrompt) {
      isPaused = false;
      await askQuestion(lastPrompt);
    }
  }
});

// ==========================
// MULAI
// ==========================
console.log("🚀 Mulai tanya jawab otomatis...");
nextQuestion();