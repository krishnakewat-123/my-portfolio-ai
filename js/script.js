// Krishna Kumar Kewat portfolio interactions
const roles = ["Python Developer", "Software Developer", "Django Developer", "Software Testing Enthusiast", "Computer Science Graduate"];
const roleNode = document.getElementById("typedRole");
let roleIndex = 0, charIndex = 0, deleting = false;
function typeRole(){
  if(!roleNode) return;
  const current = roles[roleIndex];
  roleNode.textContent = current.slice(0, charIndex);
  if(!deleting && charIndex < current.length){ charIndex++; setTimeout(typeRole, 85); }
  else if(!deleting){ deleting = true; setTimeout(typeRole, 1250); }
  else if(charIndex > 0){ charIndex--; setTimeout(typeRole, 38); }
  else { deleting = false; roleIndex = (roleIndex + 1) % roles.length; setTimeout(typeRole, 250); }
}
typeRole();

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle?.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.innerHTML = open ? '<i class="bi bi-x-lg"></i>' : '<i class="bi bi-list"></i>';
});
document.querySelectorAll(".nav-link").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
  if(menuToggle) menuToggle.innerHTML = '<i class="bi bi-list"></i>';
}));

const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("krishna-portfolio-theme");
if(savedTheme === "light") document.body.classList.add("light");
function updateThemeIcon(){ if(themeToggle) themeToggle.innerHTML = document.body.classList.contains("light") ? '<i class="bi bi-moon"></i>' : '<i class="bi bi-sun"></i>'; }
updateThemeIcon();
themeToggle?.addEventListener("click", () => {
  document.body.classList.toggle("light");
  localStorage.setItem("krishna-portfolio-theme", document.body.classList.contains("light") ? "light" : "dark");
  updateThemeIcon();
});

const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if(entry.isIntersecting){ entry.target.classList.add("visible"); revealObserver.unobserve(entry.target); }
}), {threshold: .12});
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

const sections = [...document.querySelectorAll("main section[id]")];
const navObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if(entry.isIntersecting){
    document.querySelectorAll(".nav-link").forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`));
  }
}), {rootMargin:"-35% 0px -55% 0px"});
sections.forEach(section => navObserver.observe(section));

document.getElementById("year").textContent = new Date().getFullYear();
const floatingTop = document.getElementById("floatingTop");
window.addEventListener("scroll", () => floatingTop.classList.toggle("visible", window.scrollY > 500), {passive:true});
floatingTop?.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));


const galleryFiles = Array.from({length:15}, (_,i) => `images/gallery/photo${String(i+1).padStart(2,"0")}.jpg`);
const galleryGrid = document.getElementById("galleryGrid");
galleryFiles.forEach((src,index) => {
  const button = document.createElement("button");
  button.className = "gallery-item reveal";
  button.type = "button";
  button.setAttribute("aria-label", `Open gallery image ${index+1}`);
  const img = document.createElement("img");
  img.src = src; img.alt = `Gallery placeholder ${index+1}`; img.loading = "lazy";
  button.appendChild(img); galleryGrid.appendChild(button);
  revealObserver.observe(button);
});

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCount = document.getElementById("lightboxCount");
let activeImage = 0;
function showImage(index){
  activeImage = (index + galleryFiles.length) % galleryFiles.length;
  lightboxImage.src = galleryFiles[activeImage];
  lightboxCount.textContent = `${activeImage+1} / ${galleryFiles.length}`;
}
function openLightbox(index){ showImage(index); lightbox.classList.add("open"); lightbox.setAttribute("aria-hidden","false"); document.body.style.overflow="hidden"; }
function closeLightbox(){ lightbox.classList.remove("open"); lightbox.setAttribute("aria-hidden","true"); document.body.style.overflow=""; }
galleryGrid.addEventListener("click", event => {
  const item = event.target.closest(".gallery-item");
  if(item) openLightbox([...galleryGrid.children].indexOf(item));
});
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
document.getElementById("lightboxPrev").addEventListener("click", () => showImage(activeImage-1));
document.getElementById("lightboxNext").addEventListener("click", () => showImage(activeImage+1));
lightbox.addEventListener("click", event => { if(event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", event => {
  if(!lightbox.classList.contains("open")) return;
  if(event.key === "Escape") closeLightbox();
  if(event.key === "ArrowLeft") showImage(activeImage-1);
  if(event.key === "ArrowRight") showImage(activeImage+1);
});


if (matchMedia("(pointer:fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const cursor = document.createElement("div");
  cursor.style.cssText = "position:fixed;width:7px;height:7px;border-radius:50%;background:#69e5ef;box-shadow:0 0 18px #69e5ef;pointer-events:none;z-index:200;transform:translate(-50%,-50%);opacity:.65";
  document.body.appendChild(cursor);
  window.addEventListener("mousemove", e => { cursor.style.left = e.clientX+"px"; cursor.style.top = e.clientY+"px"; }, {passive:true});
}
