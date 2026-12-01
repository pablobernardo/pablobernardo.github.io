const playerTag = document.querySelector('.player-tag');
const openingRow = playerTag.closest('.eyebrow');
const canReplay = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

playerTag.addEventListener('pointerenter', (event) => {
  if (!canReplay.matches || event.pointerType === 'touch') return;

  const animations = openingRow.getAnimations({ subtree: true });
  if (!animations.length || animations.some((animation) => animation.playState !== 'finished')) return;

  // Replay the same CSS timeline without interrupting an active sequence.
  for (const animation of animations) {
    animation.currentTime = 0;
    animation.play();
  }
});

const skillGrid = document.querySelector('.skill-cards');
const detailMotion = matchMedia('(prefers-reduced-motion: no-preference)');
const detailReplayDelay = 3000;
let selectedSkill = null;
let detailInView = false;
let detailNeedsFirstLap = false;
let hoveringDetailLink = false;
let detailReplay = null;

function stopDetailTrace() {
  clearTimeout(detailReplay);
  detailReplay = null;
  selectedSkill?.panel.classList.remove('is-tracing');
}

function canTraceDetail() {
  const focusedLink = document.activeElement?.matches('.skill-tech a') &&
    selectedSkill?.panel.contains(document.activeElement);
  return selectedSkill && detailMotion.matches && !document.hidden && !hoveringDetailLink && !focusedLink;
}

function updateDetailReplay() {
  if (!detailInView || !canTraceDetail()) {
    stopDetailTrace();
    return;
  }
  if (detailNeedsFirstLap) {
    detailNeedsFirstLap = false;
    selectedSkill.panel.classList.add('is-tracing');
    return;
  }
  if (detailReplay !== null || selectedSkill.panel.classList.contains('is-tracing')) return;

  detailReplay = setTimeout(() => {
    detailReplay = null;
    if (detailInView && canTraceDetail()) selectedSkill.panel.classList.add('is-tracing');
  }, detailReplayDelay);
}

const detailObserver = new IntersectionObserver((entries) => {
  const current = entries.find(({ target }) => target === selectedSkill?.panel);
  if (!current) return;
  detailInView = current.isIntersecting;
  updateDetailReplay();
});

skillGrid.addEventListener('animationend', (event) => {
  if (event.animationName !== 'skill-detail-lap' || !selectedSkill?.panel.contains(event.target)) return;
  selectedSkill.panel.classList.remove('is-tracing');
  updateDetailReplay();
});
skillGrid.addEventListener('focusin', updateDetailReplay);
skillGrid.addEventListener('focusout', () => queueMicrotask(updateDetailReplay));
document.addEventListener('visibilitychange', updateDetailReplay);
detailMotion.addEventListener('change', updateDetailReplay);

function placeSkillDetail(skill) {
  const columns = Number(getComputedStyle(skillGrid).getPropertyValue('--skill-columns'));
  skill.panel.style.setProperty('--detail-row', 2 + Math.floor(skill.index / columns));
}

function selectSkill(skill) {
  stopDetailTrace();
  detailObserver.disconnect();
  detailInView = false;
  detailNeedsFirstLap = Boolean(skill);
  hoveringDetailLink = false;
  if (selectedSkill) {
    selectedSkill.trigger.setAttribute('aria-expanded', 'false');
    selectedSkill.panel.hidden = true;
  }
  selectedSkill = skill;
  if (!skill) return;

  placeSkillDetail(skill);
  skill.panel.hidden = false;
  skill.trigger.setAttribute('aria-expanded', 'true');
  skill.trigger.scrollIntoView({ block: 'nearest' });
  detailObserver.observe(skill.panel);
}

skillGrid.querySelectorAll('.skill-trigger').forEach((trigger, index) => {
  const details = document.getElementById(trigger.getAttribute('aria-controls'));
  const skill = { trigger, index, panel: details.closest('.skill-detail') };
  trigger.addEventListener('click', () => selectSkill(selectedSkill === skill ? null : skill));
  details.querySelectorAll('.skill-tech a').forEach((link) => {
    function trackLinkHover(event) {
      if (selectedSkill !== skill || event.pointerType === 'touch') return;
      hoveringDetailLink = event.type === 'pointerenter';
      updateDetailReplay();
    }
    link.addEventListener('pointerenter', trackLinkHover);
    link.addEventListener('pointerleave', trackLinkHover);
  });
  details.querySelector('.skill-close').addEventListener('click', () => {
    selectSkill(null);
    trigger.focus();
  });
});

window.addEventListener('resize', () => {
  if (selectedSkill) placeSkillDetail(selectedSkill);
});
