import { artwork } from './illustrations.mjs';

const escapeHtml = (value) => value.replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);

function record(value, field) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error(`${field} must be an object`);
  }
  return value;
}

function text(value, field) {
  if (typeof value !== 'string' || !value.trim()) throw new Error(`${field} must be non-empty text`);
  return value;
}

function copy(source, field, keys) {
  const values = record(source, field);
  return Object.fromEntries(keys.map((key) => [key, escapeHtml(text(values[key], `${field}.${key}`))]));
}

function list(value, field) {
  if (!Array.isArray(value) || !value.length) throw new Error(`${field} must be a non-empty array`);
  return value;
}

function link(value, field) {
  const raw = text(value, field);
  const url = URL.parse(raw);
  if (!/^https:\/\//i.test(raw) || url?.protocol !== 'https:' || !url.hostname || url.username || url.password) {
    throw new Error(`${field} must be an absolute HTTPS URL`);
  }
  return escapeHtml(raw);
}

function asset(assets, key, field) {
  if (typeof key !== 'string' || !Object.hasOwn(assets, key)) {
    throw new Error(`${field} must match a built-in illustration key`);
  }
  return assets[key];
}

const genericTool = {
  color: '#c0dcff',
  svg: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true" focusable="false"><path fill-rule="evenodd" d="M5 1h6v4h4v6h-4v4H5v-4H1V5h4zm1 5v4h4V6z"/></svg>',
};

function renderTool(value, field) {
  const tool = record(value, field);
  const { name } = copy(tool, field, ['name']);
  const icon = tool.icon === undefined ? genericTool : asset(artwork.tools, tool.icon, `${field}.icon`);
  return `<li style="--tech: ${icon.color}">
  <a href="${link(tool.url, `${field}.url`)}" target="_blank" rel="noopener noreferrer" aria-describedby="skill-link-note">${icon.svg}${name}</a>
</li>`;
}

function renderGroup(value, field) {
  const group = record(value, field);
  const { label } = copy(group, field, ['label']);
  const tools = list(group.tools, `${field}.tools`).map((tool, i) => renderTool(tool, `${field}.tools[${i}]`));
  return `<div>
  <h5>${label}</h5>
  <ul class="skill-tech" role="list">
    ${tools.join('\n    ')}
  </ul>
</div>`;
}

function renderSkill(value, index, ids, labels) {
  const field = `skills[${index}]`;
  const skill = record(value, field);
  const { id } = skill;
  if (typeof id !== 'string' || !/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(id) || ids.has(id)) {
    throw new Error(`${field}.id must be a unique lowercase slug`);
  }
  ids.add(id);
  const emblem = asset(artwork.skills, skill.tone, `${field}.tone`);
  const tone = escapeHtml(skill.tone);
  const { title, marquee, summary, description } = copy(skill, field, ['title', 'marquee', 'summary', 'description']);
  const groups = list(skill.groups, `${field}.groups`).map((group, i) => renderGroup(group, `${field}.groups[${i}]`));
  const order = String(index + 1).padStart(2, '0');

  return `<li class="skill-card" data-tone="${tone}">
  <p class="marquee" aria-hidden="true">${order} / ${marquee} ${emblem.marquee}</p>
  <div class="skill-screen">
    <h3><button class="skill-trigger" type="button" aria-expanded="false" aria-controls="${id}-detail">${title} <span class="skill-trigger-mark" aria-hidden="true"></span></button></h3>
    <p>${summary}</p>
  </div>
</li>
<li class="skill-detail" data-tone="${tone}" role="presentation" hidden>
  <svg class="skill-detail-trace" aria-hidden="true" focusable="false"><rect x="1" y="1" pathLength="100"/></svg>
  <section class="skill-detail-content" id="${id}-detail" aria-labelledby="${id}-detail-title">
    <div class="skill-detail-head">
      <h4 id="${id}-detail-title">${emblem.emblem} <span>${title} ${labels.loadout}</span></h4>
      <button type="button" class="skill-close" aria-label="${labels.close}"><span aria-hidden="true">×</span></button>
    </div>
    <div class="skill-detail-body">
      <p>${description}</p>
      <div class="skill-loadout">
        ${groups.join('\n        ')}
      </div>
    </div>
  </section>
</li>`;
}

function renderContact(value, index) {
  const field = `contacts[${index}]`;
  const contact = record(value, field);
  const { label } = copy(contact, field, ['label']);
  const icon = contact.icon ?? 'website';
  const illustration = asset(artwork.contacts, icon, `${field}.icon`);
  return `<li data-contact="${icon}" title="${label}"><a href="${link(contact.url, `${field}.url`)}" target="_blank" rel="noopener noreferrer" aria-describedby="contact-link-note">${illustration}<span class="sr-only">${label}</span></a></li>`;
}

function renderFooterCredit(value) {
  const credit = record(value, 'footerCredit');
  const { icon, text: creditText, linkText } = copy(credit, 'footerCredit', ['icon', 'text', 'linkText']);
  return `<p class="foot-credit"><span aria-hidden="true">${icon}</span> ${creditText} <a href="${link(credit.url, 'footerCredit.url')}" target="_blank" rel="noopener noreferrer" aria-describedby="contact-link-note">${linkText}</a></p>`;
}

function renderWorkflow(value) {
  const workflow = record(value, 'workflow');
  const label = copy(workflow, 'workflow', ['description', 'idea', 'build', 'test', 'rethink', 'enjoy']);
  const discuss = copy(workflow.discuss, 'workflow.discuss', ['prefix', 'accent', 'suffix']);
  const node = (key, name) => `<span class="workflow-node workflow-${key}">${artwork.workflow[key]}<span>${name}</span></span>`;
  return `<div class="arcade-workflow" role="img" aria-label="${label.description}">
  ${node('idea', label.idea)}
  <span class="workflow-entry">→</span>
  ${node('discuss', `${discuss.prefix}<span class="workflow-ai">${discuss.accent}</span>${discuss.suffix}`)}
  <span class="workflow-down">↓</span>
  ${node('build', label.build)}
  <span class="workflow-cycle">⇄</span>
  ${node('test', label.test)}
  <span class="workflow-turn"></span>
  <span class="workflow-return"></span>
  <span class="workflow-rethink">${label.rethink}</span>
  <span class="workflow-exit">↓</span>
  ${node('enjoy', label.enjoy)}
</div>`;
}

export function renderPage(value) {
  const data = record(value, 'profile data');
  const profile = copy(data.profile, 'profile', ['name', 'mark', 'player', 'role', 'intro']);
  const handle = copy(data.profile.handle, 'profile.handle', ['accent', 'suffix']);
  const labels = copy(data.labels, 'labels', [
    'skip', 'nav', 'skills', 'contact', 'explore', 'developerMode',
    'skillSelect', 'newTab', 'loadout', 'close', 'contactNote', 'contactChannels',
  ]);
  const workflow = renderWorkflow(data.workflow);
  const ids = new Set();
  const skills = list(data.skills, 'skills').map((skill, i) => renderSkill(skill, i, ids, labels));
  const contacts = list(data.contacts, 'contacts').map(renderContact);
  const footerCredit = data.footerCredit === undefined ? '' : renderFooterCredit(data.footerCredit);
  const roleSteps = Array.from(data.profile.role).length;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${profile.intro}">
  <title>${profile.name} — ${profile.role}</title>
  <link rel="icon" type="image/svg+xml" href="./favicon.svg">
  <link rel="stylesheet" href="./styles.css">
  <script src="./interactions.js" defer></script>
</head>
<body>
  <a class="skip" href="#main">${labels.skip}</a>
  <header class="frame mast">
    <p class="mark" aria-hidden="true">${profile.mark}<span>.</span></p>
    <nav aria-label="${labels.nav}"><a href="#skills">${labels.skills}</a> <a href="#contact">${labels.contact}</a></nav>
  </header>
  <main class="frame" id="main" tabindex="-1">
    <section class="hero" aria-labelledby="name">
      <div class="hero-copy">
        <p class="eyebrow">
          <span class="player-tag" aria-hidden="true">${profile.player}</span>
          <span class="role-terminal"><span class="role-prompt" aria-hidden="true">&gt;</span><span class="role-label" style="--role-steps: ${roleSteps}">${profile.role}</span></span>
        </p>
        <h1 id="name" aria-label="${profile.name}"><span>${handle.accent}</span>${handle.suffix}</h1>
        <p class="intro">${profile.intro}</p>
        <a class="hero-link" href="#skills">${labels.explore} <span aria-hidden="true">↓</span></a>
      </div>
      <div class="arcade">
        <div class="arcade-header" aria-hidden="true">${labels.developerMode} <span class="status-lights"><i></i><i></i><i></i></span></div>
        ${artwork.screen}
        ${workflow}
      </div>
    </section>
    <section class="skills" id="skills" aria-labelledby="skills-title">
      <div class="skills-heading"><h2 id="skills-title">${labels.skillSelect}</h2></div>
      <p class="sr-only" id="skill-link-note">${labels.newTab}</p>
      <ul class="skill-cards" role="list">
        ${skills.join('\n        ')}
      </ul>
    </section>
  </main>
  <footer id="contact" class="frame foot" aria-label="${labels.contact}">
    <p class="foot-note">${artwork.note}<span>${labels.contactNote}</span></p>
    <p class="sr-only" id="contact-link-note">${labels.newTab}</p>
    <ul class="contact-list" role="list" aria-label="${labels.contactChannels}">
      ${contacts.join('\n      ')}
    </ul>${footerCredit ? `\n    ${footerCredit}` : ''}
  </footer>
</body>
</html>
`;
}
