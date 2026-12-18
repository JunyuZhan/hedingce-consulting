const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('is-open', !open);
  });
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
    });
  });
}

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealItems.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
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
    if (result && output) {
      output.textContent = summary;
      result.hidden = false;
      result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });
  const copy = document.querySelector('#copy-summary');
  const output = document.querySelector('#form-summary');
  if (copy && output) {
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(output.textContent);
        copy.textContent = '已复制';
      } catch {
        copy.textContent = '请手动复制上方文字';
      }
    });
  }
}
