// script.js

// عناصر التنقل والقوائم
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('section.page');

// إظهار صفحة مع إخفاء البقية
function showPage(id) {
  pages.forEach(page => page.classList.remove('active'));
  const target = document.getElementById(id);
  if(target) target.classList.add('active');

  // إغلاق القائمة المحمولة عند اختيار رابط
  if(mobileMenu.classList.contains('active')) {
    toggleMobileMenu();
  }
  
  updateActiveNav(id);
}

// تحديث حالة الرابط النشط في القائمة
function updateActiveNav(id) {
  navLinks.forEach(link => {
    link.parentElement.classList.remove('active');
    if(link.getAttribute('href') === ('#' + id)) {
      link.parentElement.classList.add('active');
    }
  });
}

// التمرير السلس عند الضغط على الروابط
navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const targetId = link.getAttribute('href').substring(1);
    document.getElementById(targetId).scrollIntoView({behavior: 'smooth'});
    showPage(targetId);
  });
});

// التحكم في القائمة المحمولة
function toggleMobileMenu() {
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('active');
}

// إغلاق القائمة المحمولة عند الضغط على رابط
mobileMenu.querySelectorAll('li').forEach(item => {
  item.addEventListener('click', () => toggleMobileMenu());
});

// شريط التنقل الثابت عند التمرير وتصغير الحجم
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if(window.scrollY > 50) {
    nav.classList.add('sticky');
    nav.style.padding = '5px 20px';
  } else {
    nav.classList.remove('sticky');
    nav.style.padding = '10px 20px';
  }
});

// استدعاء الصفحة الأولية
document.addEventListener('DOMContentLoaded', () => {
  showPage('home');
  hamburger.addEventListener('click', toggleMobileMenu);
});
