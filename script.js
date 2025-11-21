let postedImg = document.querySelector(".posted-img");
const heartEl = document.querySelector(".heart");
let likePost = document.querySelector(".like");
let likedEl = document.querySelector(".liked");
let savePost = document.querySelector(".save");
let savedEl = document.querySelector(".saved");

postedImg.addEventListener('dblclick', () => {

  heartEl.style.opacity = 1;
  heartEl.style.transform = "translate(-50%, -50%) scale(1) rotate(0)";

  setTimeout(() => {
    heartEl.style.transform = "translate(-50%, -400%) scale(1) rotate(40deg)";
  }, 800);

   setTimeout(() => {
        heartEl.style.opacity = 0
    }, 1000);

    setTimeout(() => {
        heartEl.style.transform = 'translate(-50%,-50%) scale(0) rotate(-40deg)'
    }, 1200);
});

likePost.addEventListener("click", () => {
    likePost.style.display = "none";
    likedEl.style.display = "block";
});

likedEl.addEventListener("click", () => {
    likedEl.style.display = "none";
    likePost.style.display = "block";
});

savePost.addEventListener("click", () => {
    savePost.style.display = "none";
    savedEl.style.display = "block";
});

savedEl.addEventListener("click", () => {
    savedEl.style.display = "none";
    savePost.style.display = "block";
});

