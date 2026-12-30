(() => {
  'use strict';

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Theme ---------- */

  function setUpTheme() {
    const toggle = $('#theme-toggle');
    const themeColor = $('meta[name="theme-color"]');

    const describe = () => {
      const isDark = root.dataset.theme === 'dark';
      toggle.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} theme`);
      themeColor.content = getComputedStyle(root).getPropertyValue('--ground').trim();
    };

    toggle.addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      const apply = () => {
        root.dataset.theme = next;
        describe();
      };
      if (document.startViewTransition && !reducedMotion.matches) document.startViewTransition(apply);
      else apply();
      try {
        localStorage.setItem('theme', next);
      } catch (error) {
        // Storage is blocked: the choice lasts until the page is closed.
      }
    });

    describe();
  }

  /* ---------- Header and navigation ---------- */

  function setUpHeader() {
    const header = $('.header');
    const update = () => header.classList.toggle('is-stuck', window.scrollY > 8);
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  // Shown after about one screen, and hidden again at the footer, which has its own link.
  function setUpBackToTop() {
    const link = $('#to-top');
    let pastStart = false;
    let atFooter = false;
    const watch = (element, onChange) => new IntersectionObserver(([entry]) => {
      onChange(entry.isIntersecting);
      link.classList.toggle('is-shown', pastStart && !atFooter);
    }).observe(element);
    watch($('#home'), (isVisible) => { pastStart = !isVisible; });
    watch($('.footer'), (isVisible) => { atFooter = isVisible; });
    // Keyboard focus follows the page to the top.
    link.addEventListener('click', (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0 });
      $('#main').focus({ preventScroll: true });
    });
  }

  function setUpMenu() {
    const toggle = $('#menu-toggle');
    const nav = $('#nav');
    const behind = [$('#main'), $('.footer')];
    const wide = window.matchMedia('(min-width: 60em)');

    const setOpen = (open) => {
      root.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      behind.forEach((element) => { element.inert = open; });
    };

    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      setOpen(open);
      if (open) $('a', nav).focus();
    });
    // The whole header closes the menu, so the name (a link to the top) works too.
    $('.header').addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && root.classList.contains('menu-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
    wide.addEventListener('change', () => setOpen(false));
  }

  function setUpActiveLink() {
    const links = new Map($$('.nav__list a').map((link) => [link.hash.slice(1), link]));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        const link = links.get(target.id);
        if (isIntersecting) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    links.forEach((link, id) => observer.observe(document.getElementById(id)));
  }

  /* ---------- Dates ---------- */

  // Counts both the first and the current month, the way LinkedIn does.
  function setUpDates() {
    const now = new Date();
    $('#year').textContent = now.getFullYear();
    $$('[data-since]').forEach((element) => {
      const [year, month] = element.dataset.since.split('-').map(Number);
      const months = (now.getFullYear() - year) * 12 + (now.getMonth() + 1 - month) + 1;
      if (months < 1) return;
      const parts = [[Math.floor(months / 12), 'year'], [months % 12, 'month']]
        .filter(([count]) => count > 0)
        .map(([count, unit]) => `${count} ${unit}${count === 1 ? '' : 's'}`);
      element.textContent = `(${parts.join(' ')})`;
    });
  }

  /* ---------- Button groups where one option is active ---------- */

  function setUpChoice(group, onChange) {
    const buttons = $$('button', group);
    buttons.forEach((button) => button.addEventListener('click', () => {
      buttons.forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
      onChange(button);
    }));
  }

  function setUpSkillsFilter() {
    const list = $('#skills-list');
    const status = $('#skills-status');
    const skills = $$('li', list);
    const intro = status.textContent;

    setUpChoice($('#skills-filter'), ({ dataset: { project }, textContent: name }) => {
      list.classList.toggle('is-filtered', Boolean(project));
      const used = skills.filter((skill) => {
        const isUsed = Boolean(project) && (skill.dataset.used || '').split(' ').includes(project);
        skill.classList.toggle('is-used', isUsed);
        return isUsed;
      });
      status.textContent = project ? `${used.length} skills used in ${name}.` : intro;
    });
  }

  /* ---------- Project details ---------- */

  // The lists are open in the HTML, so they can be read without JavaScript.
  // Phones start with them closed to keep the page short. Printing opens them all.
  function setUpProjectDetails() {
    const lists = $$('.project__details');
    if (window.matchMedia('(max-width: 37.49em)').matches) {
      lists.forEach((list) => { list.open = false; });
    }
    let closed = [];
    window.addEventListener('beforeprint', () => {
      closed = lists.filter((list) => !list.open);
      closed.forEach((list) => { list.open = true; });
    });
    window.addEventListener('afterprint', () => {
      closed.forEach((list) => { list.open = false; });
      closed = [];
    });
  }

  /* ---------- Project illustrations ---------- */

  function setUpDiffDemo() {
    const demo = $('#demo-diff');
    const rows = $$('tbody tr', demo);
    setUpChoice($('.filter', demo), ({ dataset: { impact } }) => {
      rows.forEach((row) => row.classList.toggle('is-dim', Boolean(impact) && row.dataset.impact !== impact));
    });
  }

  function setUpSlotsDemo() {
    const STEPS = 18; // half hours from 09:00 to 18:00
    const demo = $('#demo-slots');
    const result = $('.slots__result', demo);
    const sources = $$('[data-ranges]', demo).map((button) => ({
      button,
      isHours: button.dataset.kind === 'hours',
      ranges: button.dataset.ranges.split(' ').map((range) => range.split('-').map(Number)),
    }));

    const addBlock = (bar, start, end) => {
      const block = document.createElement('i');
      block.style.gridColumn = `${start + 1} / ${end + 1}`;
      bar.append(block);
      return block;
    };

    sources.forEach(({ button, ranges }) => {
      ranges.forEach(([start, end]) => addBlock($('.slots__bar', button), start, end));
    });
    const openBar = $('.slots__row--open .slots__bar', demo);
    const cells = Array.from({ length: STEPS }, (_, step) => addBlock(openBar, step, step + 1));

    // A step is open when it falls inside the owner's hours and nothing else occupies it.
    const update = () => {
      const active = sources.filter(({ button }) => button.getAttribute('aria-pressed') === 'true');
      let open = 0;
      cells.forEach((cell, step) => {
        const isOpen = active.every(({ isHours, ranges }) => {
          const covers = ranges.some(([start, end]) => step >= start && step < end);
          return isHours ? covers : !covers;
        });
        cell.classList.toggle('is-open', isOpen);
        if (isOpen) open += 1;
      });
      result.textContent = `${open} open half-hour slots`;
    };

    sources.forEach(({ button }) => button.addEventListener('click', () => {
      button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
      update();
    }));
    update();
  }

  function setUpSignatureDemo() {
    const demo = $('#demo-signature');
    const initials = $('.signature__initials', demo);
    const bind = (input, field, onChange = () => {}) => {
      const output = $(`[data-field="${field}"]`, demo);
      const original = input.value;
      input.addEventListener('input', () => {
        const value = input.value.trim() || original;
        output.textContent = value;
        onChange(value);
      });
    };
    bind($('#sig-name'), 'name', (name) => {
      const words = name.split(/\s+/);
      const letters = words.length > 1 ? [words[0], words.at(-1)] : words;
      initials.textContent = letters.map((word) => [...word][0]).join('').toUpperCase();
    });
    bind($('#sig-title'), 'title');
  }

  /* ---------- Certificates ---------- */

  // Without JavaScript, or when opened in a new tab, the links go straight to the image.
  function setUpCertificates() {
    const viewer = $('#viewer');
    const frame = $('.viewer__image', viewer);
    if (!viewer.showModal) return;

    $$('#certs a').forEach((link) => link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      const title = $('h3', link).textContent;
      const image = new Image(link.dataset.width, link.dataset.height);
      image.alt = `${title} certificate, issued by ${$('p', link).textContent} to Sangana Venkata Bhaskar Reddy`;
      image.src = link.href;
      image.addEventListener('error', () => frame.replaceChildren('This certificate could not be loaded. Please try again.'));
      $('h2', viewer).textContent = title;
      $('.viewer__full', viewer).href = link.href;
      frame.replaceChildren(image);
      viewer.showModal();
    }));

    // The dark area around the certificate closes it too. Escape is built into <dialog>.
    viewer.addEventListener('click', (event) => {
      if (event.target === viewer || event.target.closest('button')) viewer.close();
    });
  }

  /* ---------- Contact ---------- */

  function setUpCopyEmail() {
    const button = $('#copy-email');
    const label = $('span', button);
    const original = label.textContent;
    let timer;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        label.textContent = 'Copied';
      } catch (error) {
        label.textContent = 'Copy failed';
      }
      clearTimeout(timer);
      timer = setTimeout(() => { label.textContent = original; }, 2500);
    });
  }

  function setUpContactForm() {
    const form = $('#contact-form');
    const button = $('button[type="submit"]', form);
    const label = $('span', button);
    const status = $('#form-status');
    const email = $('#copy-email').dataset.copy;
    let sending = false;

    const report = (state, text) => {
      status.dataset.state = state;
      status.textContent = text;
    };

    // The browser checks required fields and the email format before "submit" fires.
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (sending) return;

      const { _honey: trap, ...data } = Object.fromEntries(new FormData(form));
      if (trap) return; // Only bots fill in the hidden field.

      sending = true;
      button.setAttribute('aria-disabled', 'true');
      label.textContent = 'Sending…';
      report('', '');

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 20000);
      try {
        const response = await fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
          signal: controller.signal,
        });
        const reply = await response.json();
        if (response.ok && String(reply.success) === 'true') {
          form.reset();
          report('success', 'Message sent. Thank you, I will reply by email.');
        } else if (/activat/i.test(reply.message)) {
          report('error', `This form is waiting for its owner to confirm it by email. Please write to ${email} instead.`);
        } else {
          throw new Error(reply.message || `HTTP ${response.status}`);
        }
      } catch (error) {
        report('error', `Your message was not sent. Please try again, or write to ${email}.`);
      } finally {
        clearTimeout(timeout);
        sending = false;
        button.removeAttribute('aria-disabled');
        label.textContent = 'Send message';
      }
    });
  }

  // Each feature is independent: if one fails, the rest of the page keeps working.
  [
    setUpTheme, setUpHeader, setUpBackToTop, setUpMenu, setUpActiveLink, setUpDates, setUpSkillsFilter,
    setUpProjectDetails, setUpDiffDemo, setUpSlotsDemo, setUpSignatureDemo, setUpCertificates, setUpCopyEmail, setUpContactForm,
  ].forEach((setUp) => {
    try {
      setUp();
    } catch (error) {
      console.error(`${setUp.name} failed`, error);
    }
  });
})();
