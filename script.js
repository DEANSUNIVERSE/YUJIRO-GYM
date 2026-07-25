// Mobile Menu Toggle
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
}

// --- 1. BMI CALCULATOR LOGIC ---
function calculateBMI() {
    const weight = parseFloat(document.getElementById('calcWeight').value);
    const heightCm = parseFloat(document.getElementById('calcHeight').value);
    const resultDiv = document.getElementById('bmiResult');

    if (!weight || !heightCm) {
        resultDiv.innerHTML = "<span style='color:#ff0055;'>Please enter valid Height and Weight!</span>";
        return;
    }

    const heightM = heightCm / 100;
    const bmi = (weight / (heightM * heightM)).toFixed(1);

    let status = "";
    if (bmi < 18.5) status = "Underweight 🦴";
    else if (bmi < 24.9) status = "Optimal / Fit 💪";
    else if (bmi < 29.9) status = "Overweight ⚠️";
    else status = "Obese 🚨";

    resultDiv.innerHTML = `Your BMI Score is <b style='color:#ff0055;'>${bmi}</b> (${status})`;
}

// --- 2. WEB3FORMS SUBMISSION LOGIC (UNCHANGED & ACTIVE) ---
document.getElementById('gymForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const term = document.getElementById('terminal-out');
    term.innerHTML = "> Transmitting Registration Request via Web3Forms API...";

    const formData = new FormData(this);

    try {
        const response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData
        });

        const data = await response.json();
        if (data.success) {
            term.innerHTML = "> ✅ REGISTRATION SUCCESSFUL! Check your email inbox paaji! 🔥";
            this.reset();
        } else {
            term.innerHTML = "> ❌ Web3Forms Error: " + data.message;
        }
    } catch (err) {
        term.innerHTML = "> ❌ Network Connection Failed! Please retry.";
    }
});

// --- 3. PYTHON + C++ BACKEND FETCH (FOR LOCALHOST TESTING) ---
async function triggerBackend() {
    const term = document.getElementById('terminal-out');
    const name = document.getElementById('username').value || 'Agent';
    term.innerHTML = "> Transmitting payload to Python & C++ Engine...";

    try {
        const res = await fetch('http://localhost:8000', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ username: name })
        });

        const data = await res.json();
        term.innerHTML = `
            > Agent: ${data.agent}<br>
            > C++ BMR Calculation: ${data.bmr} kcal<br>
            > Target Calorie Expenditure: ${data.targetCalories} kcal<br>
            > Multi-Engine Status: ${data.cpp_engine_status}
        `;
    } catch(e) {
        term.innerHTML = "> ❌ Local Server Offline! (Start 'python app.py' to test local multi-engine)";
    }
}

// --- VIDEO CONTROLS LOGIC ---
function togglePlayPause() {
    const video = document.getElementById('heroVideo');
    const btn = document.getElementById('playPauseBtn');

    if (video.paused) {
        video.play();
        btn.innerHTML = '<i class="fa-solid fa-pause"></i>';
    } else {
        video.pause();
        btn.innerHTML = '<i class="fa-solid fa-play"></i>';
    }
}

function toggleMute() {
    const video = document.getElementById('heroVideo');
    const btn = document.getElementById('muteBtn');

    if (video.muted) {
        video.muted = false;
        btn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
    } else {
        video.muted = true;
        btn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
    }
}