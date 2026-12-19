const timerEl = document.getElementById("timer");

function pad2(n) {
  return String(n).padStart(2, "0");
}

function formatElapsed(totalSeconds) {
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return days + "d " + hours + ":" + pad2(minutes) + ":" + pad2(seconds);
}

function tick() {
  const last = window.lastListened;
  if (!last || last.nowPlaying || last.at == null) {
    timerEl.textContent = formatElapsed(0);
    return;
  }
  const seconds = Math.max(0, Math.floor((Date.now() - last.at) / 1000));
  timerEl.textContent = formatElapsed(seconds);
}

tick();
setInterval(tick, 1000);
