
  // Hamburger menu
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
  });
  function closeMenu() {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
  }

  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) nav.style.boxShadow = '0 4px 30px rgba(0,0,0,0.3)';
    else nav.style.boxShadow = 'none';
  });

  // Portfolio filter
  function filterPortfolio(cat, btn) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.portfolio-item').forEach(item => {
      if (cat === 'all' || item.dataset.cat === cat) {
        item.style.display = 'block';
        item.style.animation = 'none';
        item.offsetHeight;
        item.style.animation = '';
      } else {
        item.style.display = 'none';
      }
    });
  }

  // Pricing toggle
  let isYearly = false;
  function togglePricing() {
    isYearly = !isYearly;
    const btn = document.getElementById('toggleBtn');
    const mLabel = document.getElementById('monthlyLabel');
    const yLabel = document.getElementById('yearlyLabel');
    btn.classList.toggle('yearly', isYearly);
    mLabel.classList.toggle('active', !isYearly);
    yLabel.classList.toggle('active', isYearly);
    document.querySelectorAll('.price-val').forEach(el => {
      el.textContent = isYearly ? el.dataset.yearly : el.dataset.monthly;
    });
  }

  // Toast
  function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
  }

  // Contact form
  function submitForm() {
    const name = document.getElementById('formName').value.trim();
    const email = document.getElementById('formEmail').value.trim();
    const message = document.getElementById('formMessage').value.trim();
    if (!name || !email || !message) {
      showToast('⚠️ Please fill in all required fields.');
      return;
    }
    showToast('✅ Message sent successfully! We will contact you soon.');
    document.getElementById('formName').value = '';
    document.getElementById('formEmail').value = '';
    document.getElementById('formSubject').value = '';
    document.getElementById('formMessage').value = '';
  }

  // Newsletter
  function subscribeNewsletter() {
    const email = document.getElementById('newsletterEmail').value.trim();
    if (!email || !email.includes('@')) {
      showToast('⚠️ Please enter a valid email address.');
      return;
    }
    showToast('🎉 Subscribed successfully! Welcome aboard.');
    document.getElementById('newsletterEmail').value = '';
  }

  // Scroll animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.service-card, .blog-card, .pricing-card, .portfolio-item, .stat').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });