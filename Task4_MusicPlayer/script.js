let songs = [
    {title:"Song One",artist:"Artist 1",src:"music/song1.mp3"},
    {title:"Song Two",artist:"Artist 2",src:"music/song2.mp3"},
    {title:"Song Three",artist:"Artist 3",src:"music/song3.mp3"}
];

let index = 0;
let audio = new Audio(songs[index].src);

let playBtn = document.getElementById("play");
let progress = document.getElementById("progress");
let volume = document.getElementById("volume");
let songList = document.getElementById("song-list");

function loadSong() {
    audio.src = songs[index].src;
    document.getElementById("song-title").innerText = songs[index].title;
    document.getElementById("song-artist").innerText = songs[index].artist;
    highlightSong();
}
loadSong();

playBtn.onclick = () => {
    if(audio.paused){
        audio.play();
        playBtn.innerText="⏸";
    } else {
        audio.pause();
        playBtn.innerText="▶";
    }
};

document.getElementById("prev").onclick = () => {
    index = (index - 1 + songs.length) % songs.length;
    loadSong();
    audio.play();
};

document.getElementById("next").onclick = () => {
    index = (index + 1) % songs.length;
    loadSong();
    audio.play();
};

audio.ontimeupdate = () => {
    progress.value = (audio.currentTime / audio.duration) * 100;
    updateTime();
};

progress.oninput = () => {
    audio.currentTime = (progress.value * audio.duration) / 100;
};

volume.oninput = () => audio.volume = volume.value;

function updateTime() {
    document.getElementById("current-time").innerText = formatTime(audio.currentTime);
    document.getElementById("duration").innerText = formatTime(audio.duration);
}

function formatTime(sec){
    if(!sec) return "0:00";
    let m = Math.floor(sec/60), s = Math.floor(sec%60);
    return `${m}:${s<10?"0":""}${s}`;
}

// Playlist Populate
songs.forEach((song,i)=>{
    let li = document.createElement("li");
    li.innerText = `${song.title} • ${song.artist}`;
    li.onclick = () => { index = i; loadSong(); audio.play(); };
    songList.appendChild(li);
});

// Highlight playing song
function highlightSong() {
    document.querySelectorAll("#song-list li").forEach((li,i)=>{
        li.classList.toggle("active", i === index);
    });
}
