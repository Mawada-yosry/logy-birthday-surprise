// Audio and credits are stored in assets/music/.
const tracks = [
  ['Happy Birthday to You', 'english.mp3'],
  ['كل سنة', 'kol-sana.mp3']

]
const player = new Audio()
let track = 0
let paused = true

function updateControl() {
  play.textContent = paused ? '▶' : 'Ⅱ'
  play.ariaLabel = paused ? 'Play music' : 'Pause music'
}

async function resumeMusic() {
  paused = false
  updateControl()
  try {
    await player.play()
  } catch (error) {
    if (error.name === 'AbortError') return
    updateControl()
    paused = true; updateControl(); console.warn('Playback interrupted', error)
  }
}

function change(i) {
  if (i === 2) { if (track === 1 && !player.ended) return; i = 1 }
  track = i
  song.textContent = tracks[i][0]
  player.src = 'assets/music/' + tracks[i][1]
  if (!paused) resumeMusic()
}

function music() {
  if (!player.src) change(0)
  resumeMusic()
}

player.onended = () => change(track === 0 ? 1 : 0)
play.onclick = () => {
  if (paused || player.paused) return resumeMusic()
  paused = true
  player.pause()
  updateControl()
}
mute.onclick = () => {
  player.muted = !player.muted
  mute.textContent = player.muted ? '×' : '♫'
  mute.ariaLabel = player.muted ? 'Unmute music' : 'Mute music'
}
next.onclick = () => change((track + 1) % tracks.length)


