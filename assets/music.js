// Audio and credits are stored in assets/music/.
const tracks = [
  ['Happy Birthday to You', 'english.mp3?v=vocals'],
  ['كل سنة', 'kol-sana.mp3']

]
const player = new Audio()
let track = 1
let paused = true

function updateControl() {
  play.textContent = paused ? '▶' : 'Ⅱ'
  play.ariaLabel = paused ? 'Play music' : 'Pause music'
}

async function resumeMusic() {
  paused = false
  updateControl()
  try {
    const source = player.src
    const position = player.currentTime
    // Retry a stalled start once without overriding a pause or song change.
    const retry = setTimeout(() => {
      if (paused || player.src !== source || player.currentTime !== position) return
      player.load()
      if (position) player.currentTime = position
      player.play().catch(() => { paused = true; updateControl() })
    }, 2500)
    await player.play()
    player.addEventListener('timeupdate', () => {
      if (player.currentTime !== position) clearTimeout(retry)
    }, {once:true})
  } catch (error) {
    if (error.name === 'AbortError') return
    paused = true
    updateControl()
    console.warn('Playback interrupted', error)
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
  if (!player.src) change(1)
  resumeMusic()
}

player.preload = 'metadata'
change(1)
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


