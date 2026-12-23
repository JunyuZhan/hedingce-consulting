const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');

if (toggle && nav) {
  const setMenu = (open, returnFocus = false) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
    nav.classList.toggle('is-open', open);
    if (open) nav.querySelector('a')?.focus();
    if (returnFocus) toggle.focus();
  };
  setMenu(false);
  toggle.addEventListener('click', () => {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false, true);
    }
  });
  document.addEventListener('click', (event) => {
    if (toggle.getAttribute('aria-expanded') === 'true' && !nav.contains(event.target) && !toggle.contains(event.target)) {
      setMenu(false);
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 980 && toggle.getAttribute('aria-expanded') === 'true') setMenu(false);
  });
}

// Fragment-navigation focus: when a link points to an in-page anchor (e.g.
// services/#strategy or the skip link #main), the browser scrolls but leaves
// keyboard/screen-reader focus on <body>. Make the target programmatically
// focusable and move focus there so the user lands on the content they chose.
// preventScroll keeps the browser's native scroll instead of jumping twice.
const focusFragment = () => {
  const hash = window.location.hash;
  if (!hash || hash.length < 2) return;
  let id;
  try {
    id = decodeURIComponent(hash.slice(1));
  } catch {
    return;
  }
  const target = document.getElementById(id);
  if (!target) return;
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
};
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', focusFragment);
} else {
  focusFragment();
}
window.addEventListener('hashchange', focusFragment);

// Progressive enhancement: reveal animation only applies when JS is running
// and IntersectionObserver is supported. Only offscreen items get is-pending;
// in-viewport items are marked visible immediately to avoid any flash.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealItems.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.01 });
  revealItems.forEach((item) => {
    if (item.getBoundingClientRect().top <= window.innerHeight * 0.9) {
      item.classList.add('is-visible');
    } else {
      item.classList.add('is-pending');
      observer.observe(item);
    }
  });
}

const form = document.querySelector('#contact-form');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const summary = [
      '合鼎策咨询｜合作沟通摘要',
      `姓名：${data.get('name') || '未填写'}`,
      `公司：${data.get('company') || '未填写'}`,
      `联系方式：${data.get('contact') || '未填写'}`,
      `咨询方向：${data.get('topic') || '待沟通'}`,
      '',
      '需求描述：',
      data.get('message') || '未填写'
    ].join('\n');
    const result = document.querySelector('#form-result');
    const output = document.querySelector('#form-summary');
    const status = document.querySelector('#form-status');
    if (result && output) {
      output.textContent = summary;
      result.hidden = false;
      if (status) status.textContent = '沟通摘要已生成，请复制。';
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      result.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
    }
  });
  const copy = document.querySelector('#copy-summary');
  const output = document.querySelector('#form-summary');
  const status = document.querySelector('#form-status');
  if (copy && output) {
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(output.textContent);
        copy.textContent = '已复制';
        if (status) status.textContent = '摘要已复制到剪贴板。';
      } catch {
        copy.textContent = '请手动复制上方文字';
        if (status) status.textContent = '复制失败，请手动复制上方文字。';
      }
    });
  }
}
