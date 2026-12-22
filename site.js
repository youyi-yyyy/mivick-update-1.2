/* Progressive enhancement. All content and contact links work without JavaScript. */
(() => {
  'use strict';
  const toggle = document.querySelector('.menu');
  const nav = document.querySelector('.nav-links');
  const setMenu = open => {
    if (!toggle || !nav) return;
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close ×' : 'Menu +';
  };
  if (toggle && nav) {
    // Hide the mobile navigation only once its interactive control is available.
    document.documentElement.classList.add('js');
    toggle.hidden = false;
    toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
    document.addEventListener('click', event => { if (!event.target.closest('.header')) setMenu(false); });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false); toggle.focus();
      }
    });
    window.matchMedia('(min-width: 761px)').addEventListener('change', () => setMenu(false));
  }

  const scenarios = {
    inquiries: {title:'From inquiry to next step.', description:'Keep a new customer request together, so your team knows who needs a reply.', steps:[['Capture the request','Website inquiry'],['Review service & location','Team review'],['Assign the next action','Follow-up']]},
    bookings: {title:'From request to confirmed booking.', description:'Collect the details first. Confirm availability before promising a time.', steps:[['Collect preferred date & service','Customer request'],['Check team availability','Team review'],['Confirm the appointment','Booking record']]},
    jobs: {title:'From job details to clear progress.', description:'Give your team one place to see what is needed and what happens next.', steps:[['Create a work record','Job details'],['Assign the work & add notes','Team update'],['Record completion & follow-up','Owner overview']]}
  };
  const demo = document.querySelector('[data-demo]');
  if (demo) {
    const buttons = [...demo.querySelectorAll('[data-scenario]')];
    const render = key => {
      const scenario = scenarios[key];
      if (!scenario) return;
      buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.scenario === key)));
      demo.querySelector('[data-demo-title]').textContent = scenario.title;
      demo.querySelector('[data-demo-description]').textContent = scenario.description;
      const list = demo.querySelector('[data-demo-steps]');
      list.replaceChildren(...scenario.steps.map(([title, status], index) => {
        const item = document.createElement('li');
        const count = document.createElement('span'); count.textContent = String(index + 1).padStart(2, '0');
        const label = document.createElement('b'); label.textContent = title;
        const note = document.createElement('small'); note.textContent = status;
        item.append(count, label, note); return item;
      }));
    };
    buttons.forEach(button => {button.hidden = false; button.addEventListener('click', () => render(button.dataset.scenario));});
  }

  const copy = async (value, button, status) => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(value);
      status.textContent = 'Copied. You can paste it into your email.';
    } catch {
      status.textContent = 'Copy is unavailable in this browser. Select and copy the email address or message on this page.';
      const field = document.querySelector('[data-draft-text]');
      if (button.hasAttribute('data-copy-draft') && field) {field.focus(); field.select();}
    }
  };
  document.querySelectorAll('[data-copy-email]').forEach(button => {
    button.hidden = false;
    button.addEventListener('click', () => copy('alinoor@mivick.com', button, document.querySelector('[data-email-status]')));
  });

  const form = document.querySelector('[data-inquiry]');
  if (!form) return;
  form.hidden = false;
  const preview = form.querySelector('[data-draft-preview]');
  const draft = form.querySelector('[data-draft-text]');
  const openDraft = form.querySelector('[data-open-draft]');
  const status = form.querySelector('[data-form-status]');
  const interest = new URLSearchParams(location.search).get('interest');
  if (interest && [...form.elements.interest.options].some(option => option.value === interest)) form.elements.interest.value = interest;
  const prepare = () => {
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const business = String(data.get('business') || '').trim();
    const email = String(data.get('email') || '').trim();
    const project = String(data.get('interest') || 'Not sure yet');
    const brief = String(data.get('brief') || '').trim();
    const subject = `Mivick inquiry${business ? ' — ' + business : ''}`;
    const body = ['Hello Mivick,','',`My name is ${name}${business ? ', from ' + business : ''}.`,`Reply to: ${email}`,`Interested in: ${project}`,'','What I would like to improve:',brief,'','Thank you,',name].join('\r\n');
    draft.value = `To: alinoor@mivick.com\nSubject: ${subject}\n\n${body}`;
    openDraft.href = `mailto:alinoor@mivick.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    preview.hidden = false;
    return draft.value;
  };
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    prepare();
    status.textContent = 'Your draft is ready below. Open your email app or copy the message, then send it yourself.';
    preview.querySelector('h3').focus();
  });
  // Keep an already prepared draft in sync if the visitor edits the form.
  form.addEventListener('input', () => {if (!preview.hidden) prepare();});
  form.querySelector('[data-copy-draft]').addEventListener('click', event => copy(draft.value, event.currentTarget, status));
})();
