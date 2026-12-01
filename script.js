const music = document.getElementById('song');
const musicButton = document.getElementById('music');
musicButton.addEventListener('click', async () => {
  if (music.paused) {
    try { await music.play(); musicButton.innerHTML = '♫ <span>Pause our song</span>'; }
    catch { musicButton.innerHTML = '♫ <span>Add our-song.mp3</span>'; }
  } else {
    music.pause(); musicButton.innerHTML = '♫ <span>Play our song</span>';
  }
});
document.getElementById('hug').addEventListener('click', () => {
  document.getElementById('hug-note').textContent = 'A soft hug, my Nanuuuuu. No pressure. Just love. ♡';
});
