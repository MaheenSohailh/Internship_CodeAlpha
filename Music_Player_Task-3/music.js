const $ = id => document.getElementById(id);

const audio = $("audio"),
      playBtn = $("play"),
      playBtnIcon = $("play-icon"),
      prevBtn = $("prev"),
      nextBtn = $("next"),
      title = $("title"),
      artist = $("artist"),
      cover = $("cover"),
      progress = $("progress"),
      currentTimeEl = $("current-time"),
      durationEl = $("duration"),
      volume = $("volume"),
      downloadBtn = $("download");

const songs = [
  {title:"Rockstar Dj", artist:"VFS_World", img:"./images/img1.png", src:"./songs/song1.mp3"},
  {title:"EDM dj", artist:"Foisal72", img:"./images/img2.webp", src:"./songs/song2.mp3"},
  {title:"Trending Instagram", artist:"XXXDOLM", img:"./images/img3.webp", src:"./songs/song3.mp3"},
  {title:"Instagram Reels", artist:"XXXDOLM", img:"./images/img4.webp", src:"./songs/song4.mp3"},
  {title:"Little Dolphin Fin", artist:"Lttmedia", img:"./images/img5.jpg", src:"./songs/song5.mp3"},
  {title:"Go Ahead Loop", artist:"Sonican", img:"./images/img6.jpg", src:"./songs/song6.mp3"},
  {title:"Bollywood Song", artist:"ShivamGfx", img:"./images/img7.jpg", src:"./songs/song7.mp3"},
  {title:"Fashion Show", artist:"FreeMusicLab", img:"./images/img8.jpg", src:"./songs/song8.mp3"},
  {title:"Bollywood Song", artist:"kontraa", img:"./images/img9.jpg", src:"./songs/song9.mp3"},
  {title:"UK Drill Music", artist:"kontraa", img:"./images/img10.webp", src:"./songs/song10.mp3"},
  {title:"Sapne Bade", artist:"BantiGG", img:"./images/img11.webp", src:"./songs/song11.mp3"},
  {title:"Zara Zara Hindi Sad Song", artist:"DKFILMS", img:"./images/img12.webp", src:"./songs/song12.mp3"},
  {title:"Sharafat Music", artist:"kontraa", img:"./images/img13.webp", src:"./songs/song13.mp3"},
  {title:"Naseeb Music", artist:"kontraa", img:"./images/img14.png", src:"./songs/song14.mp3"},
  {title:"BIGBOSS Song", artist:"Hitgaanastudio", img:"./images/img15.webp", src:"./songs/song15.mp3"},
  {title:"Tera Naam_ A", artist:"mtsoundscapes", img:"./images/img16.webp", src:"./songs/song16.mp3"},
  {title:"Meri Duniya Rang Laaye", artist:"mtsoundscapes", img:"./images/img17.webp", src:"./songs/song17.mp3"},
  {title:"Baras Jaye Music", artist:"kontraa", img:"./images/img18.png", src:"./songs/song18.mp3"},
  {title:"The Last Phantom Rose Alive", artist:"Suryanatta", img:"./images/img19.webp", src:"./songs/song19.mp3"},
  {title:"Hold Me Music", artist:"kontraa", img:"./images/img20.jpeg", src:"./songs/song20.mp3"}

];

let i = 0;

const load = s => (title.innerText=s.title, artist.innerText=s.artist, cover.src=s.img, audio.src=s.src);

const play = () => {
  audio.play();
  playBtnIcon.className="bi bi-pause-fill";
  cover.classList.add("rotating");
  artist.classList.add("moving-heading");
};
const pause = () => {
  audio.pause();
  playBtnIcon.className="bi bi-play-fill";
  cover.classList.remove("rotating");
  artist.classList.remove("moving-heading");
};

const change = d => (i=(i+d+songs.length)%songs.length, load(songs[i]), play());

audio.ontimeupdate = () => {
  const {currentTime, duration}=audio;
  progress.value=(currentTime/duration)*100||0;
  currentTimeEl.innerText=format(currentTime);
  durationEl.innerText=format(duration);
};
const format=t=>!t?"0:00":`${Math.floor(t/60)}:${Math.floor(t%60).toString().padStart(2,"0")}`;

progress.oninput = () => audio.currentTime=(progress.value/100)*audio.duration;
volume.oninput = () => audio.volume=volume.value;

playBtn.onclick = () => audio.paused?play():pause();
prevBtn.onclick = () => change(-1);
nextBtn.onclick = () => change(1);
audio.onended = () => change(1);

downloadBtn.onclick = () => { const a=document.createElement("a"); a.href=audio.src; a.download=songs[i].title+".mp3"; a.click(); };

load(songs[i]);