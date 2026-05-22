// Clock
function tickClock(){
  const el = document.getElementById("clock");
  if(!el) return;
  el.textContent = new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit",second:"2-digit"});
}
setInterval(tickClock, 1000); tickClock();

// Tracks
// ===== MUSIC PLAYER =====

const TRACKS = [

  {
    n:"01",
    title:"Vampire Hearts",
    artist:"HIM",
    time:"3:42",
    p:64,
    src:"assets/music/vampire heart.mp3"
  },

  {
    n:"02",
    title:"Rosemary",
    artist:"Deftones",
    time:"4:18",
    p:38,
    src:"assets/music/rosemary.mp3"
  },

  {
    n:"03",
    title:"I Dont Wanna Be Me",
    artist:"Type O Negative",
    time:"5:07",
    p:12,
    src:"assets/music/I Don't Wanna Be Me.mp3"
  }

];

const tracksEl = document.getElementById("tracks");

tracksEl.innerHTML = TRACKS.map((t,i) => `

<div class="panel scanlines p-4 neon-hover" style="margin-bottom:1rem">

  <div class="track">

    <div class="num">${t.n}</div>

    <div class="info">
      <p>${t.title}</p>
      <p>${t.artist} • ${t.time}</p>
    </div>

    <button class="play-btn nav-pill neon-hover"
            data-index="${i}">
      ▶
    </button>

  </div>

  <div class="bar">
    <div class="bar-fill"
         style="--p:${t.p}%"></div>
  </div>

</div>

`).join("");


// AUDIO

// AUDIO PLAYER

const buttons = document.querySelectorAll(".play-btn");

let currentAudio = null;
let currentBtn = null;
let currentBar = null;

buttons.forEach((btn) => {

  const index = btn.dataset.index;

  const track = TRACKS[index];

  const audio = new Audio(track.src);

  const card =
    btn.closest(".panel");

  const fillBar =
    card.querySelector(".bar-fill");

  btn.addEventListener("click", () => {

    // kalau lagu yg sama dipencet
    if(currentAudio === audio){

      if(audio.paused){

        audio.play();

        btn.innerHTML = "⏸";

      } else {

        audio.pause();

        btn.innerHTML = "▶";

      }

      return;
    }

    // reset lagu sebelumnya
    if(currentAudio){

      currentAudio.pause();

      currentAudio.currentTime = 0;

      if(currentBtn){
        currentBtn.innerHTML = "▶";
      }

      if(currentBar){
        currentBar.style.width = "0%";
      }

    }

    // set lagu baru
    currentAudio = audio;
    currentBtn = btn;
    currentBar = fillBar;

    audio.play();

    btn.innerHTML = "⏸";

    // progress bar jalan
    audio.ontimeupdate = () => {

      const progress =
        (audio.currentTime / audio.duration) * 100;

      fillBar.style.width =
        progress + "%";

    };

    // reset pas selesai
    audio.onended = () => {

      btn.innerHTML = "▶";

      fillBar.style.width = "0%";

      currentAudio = null;

    };

  });

});

// Skills
const TECHNICAL = [

  {name:"HTML / CSS", level:85},
  {name:"JAVASCRIPT", level:60},
  {name:"PYTHON", level:35},
  {name:"NETWORKING", level:25},
  {name:"LINUX", level:35},
  {name:"MIKROTIK", level:15},

];


const CREATIVE = [

  {name:"WRITING", level:90},
  {name:"UI/UX DESIGN", level:80},
  {name:"CISCO PACKET TRACER", level:45},
  {name:"PHOTO EDITING", level:85},
  {name:"VIDEO EDITING", level:60},

];



function renderSkill(containerId,data){

  const container =
    document.getElementById(containerId);


  container.innerHTML = data.map(skill=>`

    <div class="skill-item">

      <div class="skill-top">

        <span>${skill.name}</span>

        <span>${skill.level}%</span>

      </div>


      <div class="skill-track">

        <div 
          class="skill-fill"
          data-level="${skill.level}">
        </div>

      </div>

    </div>

  `).join("");

}


renderSkill(
  "technicalSkills",
  TECHNICAL
);


renderSkill(
  "creativeSkills",
  CREATIVE
);



// animate
const observer = new IntersectionObserver(entries=>{

  entries.forEach(entry=>{

    if(entry.isIntersecting){

      const bars =
        entry.target.querySelectorAll(
          ".skill-fill"
        );


      bars.forEach(bar=>{

        const level =
          bar.dataset.level;

        setTimeout(()=>{

          bar.style.width =
            level + "%";

        },200);

      });

    }

  });

},{
  threshold:.3
});


document
.querySelectorAll(".skills-column")
.forEach(col=>{

  observer.observe(col);

});

// Projects
const PROJECTS = [

  {
    title:"Panic Beauty and Fashion",
    tag:"Web Developer",
    desc:"A bold Y2K-inspired fashion website with edgy streetwear aesthetics, combining neon colors, modern visuals, and chaotic vibes. It showcases fashion inspiration, beauty, recommendations, and trendy updates for people who love unique and expressive styles.",
    img:"assets/panic.png",  link:"https://sanshavyendra.github.io/PanicBeautyFashion/"
  },

  {
    title:"Trisakti 1998",
    tag:"Web Developer",
    desc:"A historical website about the Trisakti tragedy of 1998, designed with a dark cinematic aesthetic to represent the emotional and dramatic atmosphere of Indonesia’s Reform era. The website presents the background, chronology, figures, impacts, and resolutions in a modern and engaging way.",
    img:"assets/trisakti.png",
    link:"https://sanshavyendra.github.io/TragediTrisakti-kelompok11/"
  },

  {
    title:"Hour Of Code Certificate",
    tag:"Certificate",
    desc:"Successfully completed the Hour of Code: Minecraft program, demonstrating creativity, problem-solving skills, and basic coding knowledge through interactive game-based learning.",
    img:"assets/hoc.png",
    link:"-"
  },

   {
    title:"Moodboard/Design",
    tag:"Photo Design",
    desc:"A visual moodboard project that combines colors, textures, typography, and aesthetic references to create a unique atmosphere and artistic concept inspired by Y2K, gothic, and dreamy visuals.",
    img:"assets/moodboard.png",
    link:"-"
  },

   {
    title:"Brand Logo",
    tag:"Graphic Design",
    desc:"A brand logo graphic design project focused on creating visually memorable and meaningful logos through typography, color harmony, and modern aesthetic concepts to represent a brand’s identity effectively.",
    img:"assets/logo.png",
    link:"-"
  },
    {
    title:"Online E-book Store",
    tag:"Online Shop",
    desc:"A digital online shop project built using s.id to share and sell original e-books and fictional stories. Designed with a simple and aesthetic interface, this project focuses on creative writing, digital publishing, and easy access for readers",
    img:"assets/store.png",
    link:"https://s.id/MaveWrittings"
  },

];

document.getElementById("projects").innerHTML = PROJECTS.map(p=>`

<a href="${p.link}" 
   target="_blank"
   class="panel scanlines proj neon-hover project-link"
   style="overflow:hidden">

  <div class="project-img-wrap">

    <img src="${p.img}" alt="${p.title}" loading="lazy"/>

    <div class="project-overlay">
      <span>SHOW MORE</span>
    </div>

  </div>

  <div class="meta">
    <p class="tag">${p.tag}</p>
    <h3>${p.title}</h3>
    <p>${p.desc}</p>
  </div>

</a>

`).join("");

// Lace rails skulls
function fillRail(sel){
  const r = document.querySelector(sel);
  if(!r) return;
  let html = "";
  for(let i=0;i<14;i++) html += `<span>${i%2===0?"☠":"☥"}</span>`;
  r.innerHTML = html;
}
fillRail(".rail.left"); fillRail(".rail.right");


// ===== PROJECT SLIDER =====

const slider =
  document.querySelector(".proj-slider");

const nextBtn =
  document.querySelector(".next");

const prevBtn =
  document.querySelector(".prev");

nextBtn.addEventListener("click",()=>{

  slider.scrollBy({
    left:360,
    behavior:"smooth"
  });

});

prevBtn.addEventListener("click",()=>{

  slider.scrollBy({
    left:-360,
    behavior:"smooth"
  });

});