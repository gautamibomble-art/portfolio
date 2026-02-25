// Particle Background
const canvas = document.getElementById("particle-canvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let particles = [];
for(let i=0;i<150;i++){
  particles.push({x: Math.random()*canvas.width, y: Math.random()*canvas.height, size: Math.random()*3+1, speedX: (Math.random()-0.5)*1.5, speedY: (Math.random()-0.5)*1.5});
}
function animateParticles(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particles.forEach(p=>{
    p.x+=p.speedX; p.y+=p.speedY;
    if(p.x<0||p.x>canvas.width)p.speedX*=-1;
    if(p.y<0||p.y>canvas.height)p.speedY*=-1;
    ctx.fillStyle="rgba(255,77,205,0.8)";
    ctx.beginPath();
    ctx.arc(p.x,p.y,p.size,0,Math.PI*2); ctx.fill();
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();
window.addEventListener("resize", ()=>{ canvas.width=window.innerWidth; canvas.height=window.innerHeight; });


document.addEventListener("mousemove", e=>{
  const x = (e.clientX/window.innerWidth-0.5)*20;
  const y = (e.clientY/window.innerHeight-0.5)*20;
  document.querySelectorAll(".panel").forEach(p=>{
    const front = p.querySelector(".layer-front");
    const mid = p.querySelector(".layer-mid");
    const back = p.querySelector(".layer-back");
    if(front) front.style.transform=`translateX(${x}px) translateY(${y}px)`;
    if(mid) mid.style.transform=`translateX(${x/2}px) translateY(${y/2}px)`;
    if(back) back.style.transform=`translateX(${x/4}px) translateY(${y/4}px)`;
  });
});


document.addEventListener("mousemove", e=>{
  const glow = document.createElement("div");
  glow.classList.add("mouse-glow");
  glow.style.left = e.clientX+"px";
  glow.style.top = e.clientY+"px";
  document.body.appendChild(glow);
  setTimeout(()=>glow.remove(), 500);
});
const form = document.getElementById("feedbackForm");
const feedbackList = document.getElementById("feedbackList");
const formMessage = document.getElementById("formMessage");

// Load stored feedback when page loads
window.addEventListener("DOMContentLoaded", () => {
  const storedFeedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];
  storedFeedbacks.forEach(displayFeedback);
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  
  if (!name || !email || !message) {
    formMessage.textContent = "All fields are required!";
    formMessage.style.color = "red";
    return;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(email)) {
    formMessage.textContent = "Enter a valid email!";
    formMessage.style.color = "red";
    return;
  }

  
  const feedback = { name, email, message };


  const feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];
  feedbacks.push(feedback);
  localStorage.setItem("feedbacks", JSON.stringify(feedbacks));

  
  displayFeedback(feedback);

  
  formMessage.textContent = "🎉 Feedback submitted successfully!";
  formMessage.style.color = "limegreen";
  formMessage.style.fontWeight = "bold";

  
 function displayFeedback(feedback) {
  const div = document.createElement("div");
  div.classList.add("feedback-item");
  div.innerHTML = `<strong>${feedback.name}</strong> (${feedback.email}): ${feedback.message}`;
  feedbackList.appendChild(div);
}
  
  form.reset();
});

