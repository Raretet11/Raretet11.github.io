const fs = require('node:fs');
const path = require('node:path');
const resume = require('./src/resume.cjs');
const technology = require('./src/technology.cjs');

const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8');
const bytes = name => fs.readFileSync(path.join(__dirname, name));
const escape = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character]);
const icons = new Map(Object.entries(technology));
const translatedTags = new Map([
  ['Ахо-Корасик', 'Aho–Corasick'],
  ['Математика', 'Mathematics'],
  ['Алгоритмы', 'Algorithms']
]);

function localized(tag, value, translation, attributes = '') {
  const language = translation && translation !== value ? ' data-en="' + escape(translation) + '"' : '';
  return '<' + tag + attributes + language + '>' + escape(value) + '</' + tag + '>';
}

function tags(labels) {
  if (!labels?.length) return '';
  const markup = labels.map(label => {
    const icon = icons.get(label);
    const picture = icon ? '<img src="./assets/' + escape(icon) + '.png" alt="" width="16" height="16">' : '';
    return '<li data-tech="' + escape(label) + '">' + picture + localized('span', label, translatedTags.get(label)) + '</li>';
  }).join('');
  return '<ul class="tags tech-tags" aria-label="Технологии" data-en-aria-label="Technologies">' + markup + '</ul>';
}

function heading(id, title, titleEn) {
  return '<header class="intro">' + localized('h2', title, titleEn, ' id="' + id + '-title"') + '</header>';
}

function period(value, translation) {
  return localized('p', value, translation, ' class="entry-period"');
}

function meta(value, translation) {
  return localized('p', value, translation, ' class="entry-meta"');
}

function experience(item) {
  const en = item.en || {};
  const bullets = item.bullets.map((bullet, index) => localized('li', bullet, en.bullets?.[index])).join('');
  const organization = [item.name, item.city].filter(Boolean).join(' · ');
  const organizationEn = [en.name || item.name, en.city || item.city].filter(Boolean).join(' · ');
  return '<article class="entry">' + period(item.dates, en.dates) + '<div>' +
    localized('h3', item.role, en.role) + meta(organization, organizationEn) +
    '<ul class="achievements">' + bullets + '</ul>' + tags(item.tags) + '</div></article>';
}

function project(item) {
  const en = item.en || {};
  const link = item.link ? localized('a', 'Ссылка на проект', 'View on GitHub',
    ' class="project-link" href="' + escape(item.link) + '" aria-label="' + escape(item.name + ' на GitHub') +
    '" data-en-aria-label="' + escape((en.name || item.name) + ' on GitHub') + '"') : '';
  const status = item.status ? localized('p', item.status, en.status, ' class="project-status"') : '';
  return '<article class="cell">' + localized('h3', item.name, en.name) +
    localized('p', item.summary, en.summary) + status + tags(item.tags) + link + '</article>';
}

function education(item) {
  const en = item.en || {};
  return '<article class="entry">' + period(item.dates, en.dates) + '<div>' +
    localized('h3', item.name, en.name) + meta(item.summary, en.summary) +
    (item.city ? meta(item.city, en.city) : '') + tags(item.tags) + '</div></article>';
}

function award(item) {
  return '<article class="entry">' + period(item.year) + '<div>' +
    localized('h3', item.name, item.en?.name) + meta(item.result, item.en?.result) + '</div></article>';
}

function contact(item) {
  return '<div>' + localized('dt', item.title, item.en?.title) +
    '<dd><a href="' + escape(item.href) + '">' + escape(item.text) + '</a></dd></div>';
}

function list(records, render) {
  return records.map(render).join('\n');
}

function grid(contents) {
  return '<div class="grid">\n' + contents + '\n</div>';
}

function skillCell(title, titleEn, items) {
  return '<div class="cell">' + localized('h3', title, titleEn) + tags(items) + '</div>';
}

const nonToolTags = new Set([...resume.skills.languages, ...resume.skills.topics]);
const workTags = [...resume.experience, ...resume.projects].flatMap(item => item.tags ?? []);
const tools = [...new Set([...resume.skills.tools, ...workTags])].filter(tag => !nonToolTags.has(tag));

const sections = [
  {
    id: 'experience', className: 'paper', nav: 'Опыт', navEn: 'Experience',
    heading: '<header class="intro"><h2 id="experience-title"><span data-en="Work">Опыт</span> <em data-en="experience">работы</em></h2></header>',
    content: list(resume.experience, experience)
  },
  { id: 'projects', className: 'gap', nav: 'Проекты', navEn: 'Projects', content: grid(list(resume.projects, project)) },
  {
    id: 'skills', className: 'paper', nav: 'Навыки', navEn: 'Skills',
    content: grid(skillCell('Языки программирования', 'Programming languages', resume.skills.languages) +
      skillCell('Инструменты и технологии', 'Tools and technologies', tools))
  },
  {
    id: 'education', className: 'gap', nav: 'Образование', navEn: 'Education',
    content: list(resume.education, education) + '\n' +
      heading('training', 'Дополнительное образование', 'Additional education') + '\n' +
      list(resume.training, education) + '\n' +
      heading('awards', 'Олимпиады и конкурсы', 'Olympiads and competitions') + '\n' +
      list([...resume.awards].sort((a, b) => b.year - a.year), award)
  },
  {
    id: 'contacts', className: 'paper contacts', nav: 'Контакты', navEn: 'Contact',
    content: '<dl class="contact-list">' + list(resume.contacts, contact) + '</dl>'
  }
];

function section({ id, className, nav, navEn, heading: customHeading, content }) {
  return '<section class="' + className + '" id="' + id + '" aria-labelledby="' + id + '-title" tabindex="-1">\n' +
    '  <div class="col">\n' + (customHeading || heading(id, nav, navEn)) + '\n' + content + '\n  </div>\n</section>';
}

const navItems = [{ id: 'profile', nav: 'Профиль', navEn: 'Profile' }, ...sections];
const nav = navItems.map(({ id, nav, navEn }, index) => {
  const current = index === 0 ? ' aria-current="location"' : '';
  return '    <li>' + localized('a', nav, navEn, ' href="#' + id + '"' + current) + '</li>';
}).join('\n');
const en = resume.en;
const localFonts = read('assets/styles.css').match(/@font-face\s*\{[^}]*\}/g).join('\n')
  .replace(/url\("\.\/(fonts\/[^"]+)"\)/g, (_, name) => {
    return 'url("data:font/woff2;base64,' + bytes('assets/' + name).toString('base64') + '")';
  });
const values = {
  TITLE: resume.name + ' — Резюме', TITLE_EN: en.name + ' — Resume',
  DESCRIPTION: 'Резюме · ' + resume.name, DESCRIPTION_EN: 'Resume · ' + en.name,
  GIVEN: resume.givenName, GIVEN_EN: en.givenName, FAMILY: resume.familyName, FAMILY_EN: en.familyName,
  MISTYPED: resume.mistypedFamilyName, MISTYPED_EN: en.mistypedFamilyName,
  FOCUS: resume.focus, FOCUS_EN: en.focus, ABOUT: resume.about, ABOUT_EN: en.about,
  CITY: resume.city, CITY_EN: en.city,
  NAV: nav, SECTIONS: list(sections, section), LOCAL_FONTS: localFonts
};

const markup = new Set(['NAV', 'SECTIONS', 'LOCAL_FONTS']);
const html = read('src/template.html').replace(/\{\{([A-Z_]+)\}\}/g, (_, key) => {
  if (!Object.hasOwn(values, key)) throw new Error('Unknown template placeholder: ' + key);
  return markup.has(key) ? values[key] : escape(values[key]);
});
fs.writeFileSync(path.join(__dirname, 'index.html'), html);
