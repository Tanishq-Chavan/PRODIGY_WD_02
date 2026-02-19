// ===== Variables =====
let startTime = 0;   // when the timer was last started
let elapsed = 0;     // total elapsed milliseconds (paused time saved here)
let timer = null;    // holds the setInterval reference
let running = false; // is the stopwatch currently running?
let lapCount = 0;    // number of laps recorded

// ===== Format ms into MM:SS.cc =====
function formatTime(ms) {
  const totalSec = Math.floor(ms / 1000);
  const mins    = Math.floor(totalSec / 60).toString().padStart(2, '0');
  const secs    = (totalSec % 60).toString().padStart(2, '0');
  const centis  = Math.floor((ms % 1000) / 10).toString().padStart(2, '0');
  return { mins, secs, centis };
}

// ===== Update the display every 30ms =====
function updateDisplay() {
  const now = elapsed + (Date.now() - startTime);
  const { mins, secs, centis } = formatTime(now);
  document.getElementById('display').innerHTML =
    `${mins}:${secs}<span class="ms">.${centis}</span>`;
}

// ===== Start / Stop Toggle =====
function toggleStart() {
  const btn    = document.getElementById('startBtn');
  const disp   = document.getElementById('display');
  const status = document.getElementById('status');

  if (!running) {
    // --- START ---
    startTime = Date.now();
    timer     = setInterval(updateDisplay, 30);
    running   = true;

    btn.textContent = 'Stop';
    btn.classList.add('running');
    disp.classList.add('running');
    status.textContent = 'running';
    status.classList.add('active');

  } else {
    // --- STOP / PAUSE ---
    elapsed += Date.now() - startTime;
    clearInterval(timer);
    running = false;

    btn.textContent = 'Start';
    btn.classList.remove('running');
    disp.classList.remove('running');
    status.textContent = 'paused';
    status.classList.remove('active');

    updateDisplay(); // freeze display at exact paused time
  }
}

// ===== Record a Lap =====
function recordLap() {
  // Don't record if stopwatch has never been started
  if (!running && elapsed === 0) return;

  lapCount++;

  // Get current total time
  const now = elapsed + (running ? Date.now() - startTime : 0);
  const { mins, secs, centis } = formatTime(now);

  // Build lap item element
  const list = document.getElementById('lapsList');
  const item = document.createElement('div');
  item.className = 'lap-item';
  item.innerHTML = `
    <span class="lap-num">Lap ${lapCount}</span>
    <span class="lap-time">${mins}:${secs}.${centis}</span>
  `;

  // Insert at top so newest lap is first
  list.insertBefore(item, list.firstChild);

  // Show the "Lap Times" heading
  document.getElementById('lapsTitle').style.display = 'block';
}

// ===== Reset Everything =====
function resetTimer() {
  clearInterval(timer);

  // Reset all variables
  running   = false;
  elapsed   = 0;
  lapCount  = 0;

  // Reset display
  document.getElementById('display').innerHTML =
    '00:00<span class="ms">.00</span>';
  document.getElementById('display').classList.remove('running');

  // Reset button
  document.getElementById('startBtn').textContent = 'Start';
  document.getElementById('startBtn').classList.remove('running');

  // Reset status
  document.getElementById('status').textContent = 'ready';
  document.getElementById('status').classList.remove('active');

  // Clear laps
  document.getElementById('lapsList').innerHTML = '';
  document.getElementById('lapsTitle').style.display = 'none';
}