/* ZERO TO FIT - global app script */
document.addEventListener('DOMContentLoaded', () => {
  // Inject loader
  const loader = document.createElement('div');
  loader.id = 'loader';
  loader.innerHTML = '<div class="loader-ring"></div>';
  document.body.prepend(loader);
  window.addEventListener('load', () => setTimeout(() => loader.classList.add('hide'), 350));
  // Progress bar
  const bar = document.createElement('div');
  bar.id = 'progressBar';
  document.body.appendChild(bar);
  // Back to top
  const back = document.createElement('button');
  back.id = 'backTop';
  back.innerHTML = '<i class="bi bi-arrow-up"></i>';
  back.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  document.body.appendChild(back);
  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    bar.style.width = pct + '%';
    back.classList.toggle('show', window.scrollY > 400);
    const nav = document.querySelector('.navbar');
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 30);
  });
  // Particles for hero
  const hero = document.querySelector('.hero');
  if (hero) {
    const pc = document.createElement('div');
    pc.className = 'particles';
    for (let i = 0; i < 25; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.animationDuration = (8 + Math.random() * 12) + 's';
      p.style.animationDelay = Math.random() * 8 + 's';
      p.style.width = p.style.height = (2 + Math.random() * 5) + 'px';
      if (Math.random() > 0.5) p.style.background = 'var(--secondary)', p.style.boxShadow = '0 0 10px var(--secondary)';
      pc.appendChild(p);
    }
    hero.appendChild(pc);
  }
  // Counters
  document.querySelectorAll('.counter').forEach(el => {
    const target = +el.dataset.target || 0;
    let n = 0;
    const step = Math.max(1, target / 60);
    const t = setInterval(() => {
      n += step;
      if (n >= target) { n = target; clearInterval(t); }
      el.textContent = Math.floor(n).toLocaleString() + (el.dataset.suffix || '');
    }, 25);
  });
  // AOS init if loaded
  if (window.AOS) AOS.init({ duration: 800, once: true, offset: 60 });
  // Newsletter dummy
  document.querySelectorAll('.newsletter form').forEach(f => {
    f.addEventListener('submit', e => { e.preventDefault(); toast('Subscribed! Welcome aboard 💪'); f.reset(); });
  });
  // Active nav link
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar .nav-link').forEach(l => {
    if (l.getAttribute('href') === path) l.classList.add('active');
  });
  // Logged-in user UI
  refreshAuthUI();
});
// ---------- Shared HTML injection ----------
function buildNavbar(){
  return `
<nav class="navbar navbar-expand-lg fixed-top">
  <div class="container">
    <a class="navbar-brand" href="index.html">ZERO<span class="dot">.</span>TO<span class="dot">.</span>FIT</a>
    <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nav"><span class="navbar-toggler-icon"></span></button>
    <div class="collapse navbar-collapse" id="nav">
      <ul class="navbar-nav ms-auto align-items-lg-center">
        <li class="nav-item"><a class="nav-link" href="index.html">Home</a></li>
        <li class="nav-item"><a class="nav-link" href="about.html">About</a></li>
        <li class="nav-item"><a class="nav-link" href="workouts.html">Workouts</a></li>
        <li class="nav-item"><a class="nav-link" href="ai-assistant.html">AI Coach</a></li>
        <li class="nav-item"><a class="nav-link" href="pricing.html">Pricing</a></li>
        <li class="nav-item"><a class="nav-link" href="trainers.html">Trainers</a></li>
        <li class="nav-item"><a class="nav-link" href="contact.html">Contact</a></li>
        <li class="nav-item ms-lg-2" id="navAuth">
          <a class="btn-ghost me-2" href="login.html">Login</a>
          <a class="btn-neon" href="signup.html">Signup</a>
        </li>
      </ul>
    </div>
  </div>
</nav>`;
}
function buildFooter(){
  return `
<footer>
  <div class="container">
    <div class="row g-4">
      <div class="col-lg-4">
        <h4 class="mb-3">ZERO<span style="color:var(--primary)">.</span>TO<span style="color:var(--primary)">.</span>FIT</h4>
        <p class="text-soft">Transform your body and mind with AI-powered workouts, expert trainers and personalized training plans built for every fitness level.</p>
        <div class="social-icons mt-3">
          <a href="#"><i class="bi bi-instagram"></i></a>
          <a href="#"><i class="bi bi-twitter-x"></i></a>
          <a href="#"><i class="bi bi-youtube"></i></a>
          <a href="#"><i class="bi bi-tiktok"></i></a>
          <a href="#"><i class="bi bi-facebook"></i></a>
        </div>
      </div>
      <div class="col-6 col-lg-2"><h5>Explore</h5>
        <a href="workouts.html">Workouts</a><a href="training-plans.html">Plans</a><a href="trainers.html">Trainers</a><a href="gallery.html">Gallery</a>
      </div>
      <div class="col-6 col-lg-2"><h5>Account</h5>
        <a href="login.html">Login</a><a href="signup.html">Signup</a><a href="dashboard.html">Dashboard</a><a href="pricing.html">Pricing</a>
      </div>
      <div class="col-12 col-lg-4"><h5>Newsletter</h5>
        <p class="text-soft">Get weekly fitness tips and exclusive plans.</p>
        <form class="newsletter d-flex"><input type="email" placeholder="Your email" required><button type="submit">Join</button></form>
      </div>
    </div>
    <hr class="my-4" style="border-color:rgba(255,255,255,.05)">
    <div class="d-flex flex-wrap justify-content-between text-soft small">
      <span>© ${new Date().getFullYear()} Zero To Fit. All rights reserved.</span>
      <span><a href="privacy-policy.html">Privacy</a> · <a href="terms.html">Terms</a></span>
    </div>
  </div>
</footer>`;
}
// Auto-inject if placeholders exist
(function(){
  const exec = () => {
    const n = document.getElementById('navbar-mount');
    const f = document.getElementById('footer-mount');
    if (n) n.outerHTML = buildNavbar();
    if (f) f.outerHTML = buildFooter();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', exec); else exec();
})();
// ---------- Auth UI ----------
function refreshAuthUI(){
  const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
  const slot = document.getElementById('navAuth');
  if (!slot) return;
  if (user) {
    slot.innerHTML = `
      <a class="btn-ghost me-2" href="${user.role==='admin'?'admin.html':'dashboard.html'}"><i class="bi bi-person-circle me-1"></i>${user.name.split(' ')[0]}</a>
      <button class="btn-neon" onclick="logout()">Logout</button>`;
  }
}
function logout(){
  localStorage.removeItem('currentUser');
  toast('Logged out');
  setTimeout(()=>location.href='index.html', 600);
}
// ---------- Toast ----------
function toast(msg, type='ok'){
  const t = document.createElement('div');
  t.className = 'toast-zt' + (type==='error' ? ' error':'');
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => { t.style.opacity = 0; t.style.transition='.4s'; }, 2500);
  setTimeout(() => t.remove(), 3000);
}
// ---------- Protect page ----------
function requireLogin(){
  const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
  if (!user) {
    const html = `<div class="modal fade show" style="display:block;background:rgba(0,0,0,.8)" tabindex="-1"><div class="modal-dialog modal-dialog-centered"><div class="modal-content text-center p-4"><div class="modal-body"><i class="bi bi-lock-fill" style="font-size:3rem;color:var(--primary)"></i><h4 class="mt-3">Login Required</h4><p class="text-soft">Please login first to continue training.</p><a class="btn-neon" href="login.html">Login Now</a> <a class="btn-ghost ms-2" href="signup.html">Signup</a></div></div></div></div>`;
    document.body.insertAdjacentHTML('beforeend', html);
    document.body.style.overflow = 'hidden';
    return false;
  }
  return true;
}
