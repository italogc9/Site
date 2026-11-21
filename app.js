/* Interações locais: não há backend, autenticação ou envio de mensagens. */
(() => {
  'use strict';
  const root = document.documentElement;
  const storageKey = 'italo-portfolio-preferencias-v1';
  const defaults = { theme: 'light', scale: 100, contrast: false };
  const byId = (id) => document.getElementById(id);
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  let preferences = { ...defaults };
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
    if (saved.theme === 'light' || saved.theme === 'dark') preferences.theme = saved.theme;
    if (Number.isFinite(saved.scale)) preferences.scale = clamp(saved.scale, 90, 130);
    if (typeof saved.contrast === 'boolean') preferences.contrast = saved.contrast;
  } catch { /* Bloqueio de armazenamento não impede o uso do site. */ }

  function applyPreferences() {
    root.dataset.theme = preferences.theme;
    root.style.setProperty('--font-scale', String(preferences.scale / 100));
    root.classList.toggle('high-contrast', preferences.contrast);
    if (byId('themeLight')) byId('themeLight').setAttribute('aria-pressed', String(preferences.theme === 'light'));
    if (byId('themeDark')) byId('themeDark').setAttribute('aria-pressed', String(preferences.theme === 'dark'));
    if (byId('fontSizeOutput')) byId('fontSizeOutput').textContent = `${preferences.scale}%`;
    if (byId('contrastToggle')) {
      byId('contrastToggle').setAttribute('aria-pressed', String(preferences.contrast));
      byId('contrastToggle').textContent = preferences.contrast ? 'Ativado' : 'Desativado';
    }
  }
  function updatePreferences(next) {
    preferences = { ...preferences, ...next };
    applyPreferences();
    try { localStorage.setItem(storageKey, JSON.stringify(preferences)); } catch { /* Preferência vale na aba atual. */ }
  }
  applyPreferences();
  byId('themeLight')?.addEventListener('click', () => updatePreferences({ theme: 'light' }));
  byId('themeDark')?.addEventListener('click', () => updatePreferences({ theme: 'dark' }));
  byId('fontDecrease')?.addEventListener('click', () => updatePreferences({ scale: clamp(preferences.scale - 10, 90, 130) }));
  byId('fontIncrease')?.addEventListener('click', () => updatePreferences({ scale: clamp(preferences.scale + 10, 90, 130) }));
  byId('contrastToggle')?.addEventListener('click', () => updatePreferences({ contrast: !preferences.contrast }));
  byId('resetPreferences')?.addEventListener('click', () => updatePreferences({ ...defaults }));

  const slides = [...document.querySelectorAll('.slide')];
  const dots = [...document.querySelectorAll('.carousel-dot')];
  let currentSlide = 0;
  function showSlide(index) {
    if (!slides.length) return;
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== currentSlide; });
    dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === currentSlide);
      if (i === currentSlide) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  }
  byId('prevSlide')?.addEventListener('click', () => showSlide(currentSlide - 1));
  byId('nextSlide')?.addEventListener('click', () => showSlide(currentSlide + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => showSlide(i)));

  const tabs = [...document.querySelectorAll('[role="tab"][data-category]')];
  const projectCards = [...document.querySelectorAll('.project-card')];
  const searchInput = byId('projectSearch');
  let category = 'todos';
  const normalize = (value) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  function filterProjects() {
    const query = normalize(searchInput?.value || '');
    let total = 0;
    projectCards.forEach((card) => {
      const matchesCategory = category === 'todos' || card.dataset.category === category;
      const content = normalize(`${card.textContent} ${card.dataset.search || ''}`);
      const visible = matchesCategory && content.includes(query);
      card.hidden = !visible;
      if (visible) total += 1;
    });
    const counter = byId('projectCount');
    if (counter) counter.textContent = `${total} ${total === 1 ? 'projeto encontrado' : 'projetos encontrados'}.`;
    if (byId('emptyProjects')) byId('emptyProjects').hidden = total !== 0;
  }
  function selectTab(tab, focus = false) {
    category = tab.dataset.category;
    tabs.forEach((element) => {
      const selected = element === tab;
      element.setAttribute('aria-selected', String(selected));
      element.tabIndex = selected ? 0 : -1;
      element.classList.toggle('is-active', selected);
    });
    const panel = byId('painel-projetos');
    if (panel) panel.setAttribute('aria-labelledby', tab.id);
    filterProjects();
    if (focus) tab.focus();
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (event) => {
      let nextIndex;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') nextIndex = (index + tabs.length - 1) % tabs.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = tabs.length - 1;
      else return;
      event.preventDefault();
      selectTab(tabs[nextIndex], true);
    });
  });
  searchInput?.addEventListener('input', filterProjects);
  byId('clearFilters')?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    selectTab(tabs[0]);
    searchInput?.focus();
  });

  // Depois de uma edição, a última confirmação deixa de valer.
  function clearFeedbackOnEdit(formId, feedbackId) {
    byId(formId)?.addEventListener('input', () => {
      const feedback = byId(feedbackId);
      feedback.textContent = '';
      delete feedback.dataset.kind;
    });
  }
  clearFeedbackOnEdit('contactForm', 'contactFeedback');
  clearFeedbackOnEdit('loginForm', 'loginFeedback');

  byId('contactForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const feedback = byId('contactFeedback');
    if (!form.reportValidity()) {
      if (feedback) { feedback.dataset.kind = 'error'; feedback.textContent = 'Revise os campos obrigatórios.'; }
      return;
    }
    if (feedback) {
      feedback.dataset.kind = 'success';
      feedback.textContent = 'Dados válidos! Esta é uma demonstração: a mensagem não foi enviada.';
    }
    // Não há envio de dados nem armazenamento do formulário.
  });
  byId('loginForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const feedback = byId('loginFeedback');
    if (!form.reportValidity()) return;
    if (feedback) {
      feedback.dataset.kind = 'success';
      feedback.textContent = 'Campos válidos. Login demonstrativo: nenhuma autenticação foi realizada.';
    }
    // A senha não é salva, transmitida, registrada ou comparada.
  });
  byId('togglePassword')?.addEventListener('click', (event) => {
    const field = byId('loginPassword');
    if (!field) return;
    const isVisible = field.type === 'password';
    field.type = isVisible ? 'text' : 'password';
    event.currentTarget.textContent = isVisible ? 'Ocultar' : 'Mostrar';
    event.currentTarget.setAttribute('aria-pressed', String(isVisible));
    event.currentTarget.setAttribute('aria-label', isVisible ? 'Ocultar senha' : 'Mostrar senha');
  });
  if (byId('currentYear')) byId('currentYear').textContent = String(new Date().getFullYear());
})();
