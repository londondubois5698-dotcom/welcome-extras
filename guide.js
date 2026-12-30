// Keep the original destination as a fallback on browsers without dialogs.
if (typeof HTMLDialogElement !== 'undefined' && HTMLDialogElement.prototype.showModal) {
  for (const link of document.querySelectorAll('[data-guide]')) {
    const dialog = document.getElementById(link.dataset.guide);
    link.setAttribute('aria-haspopup', 'dialog');
    link.href = '#' + dialog.id;
    dialog.querySelector('.close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => {
      if (!dialog.open && location.hash === link.hash) {
        if (history.state?.guide === dialog.id) history.back();
        else history.replaceState(null, '', location.pathname + location.search);
      }
    });
    const help = document.createElement('a');
    help.href = document.querySelector('.vip').href;
    help.className = 'call-help';
    help.textContent = 'Call VIP support at 833-603-3322';
    dialog.querySelector('.body').append(help);

    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      history.pushState({ guide: dialog.id }, '', link.hash);
      showGuide();
    });
  }

  function showGuide() {
    for (const dialog of document.querySelectorAll('dialog')) {
      if (location.hash === '#' + dialog.id) {
        dialog.showModal();
        dialog.scrollTop = 0;
      } else if (dialog.open) {
        dialog.close();
      }
    }
  }

  window.addEventListener('popstate', showGuide);
  showGuide();
}

for (const group of document.querySelectorAll('.choices')) {
  const dialog = group.closest('dialog');
  for (const option of group.querySelectorAll('button')) {
    option.addEventListener('click', () => {
      for (const button of group.querySelectorAll('button')) {
        const selected = button === option;
        button.setAttribute('aria-pressed', selected);
        document.getElementById(button.getAttribute('aria-controls')).hidden = !selected;
      }
      for (const step of dialog.querySelectorAll('[data-for]')) {
        step.hidden = step.dataset.for !== option.getAttribute('aria-controls');
      }
    });
  }
}

const device = document.getElementById('device');
function showDevice() {
  for (const path of document.querySelectorAll('.path p')) path.hidden = path.id !== device.value;
}
device.addEventListener('change', showDevice);
showDevice();

for (const link of document.querySelectorAll('a[href^="https:"]')) {
  link.target = '_blank';
  link.rel = 'noopener';
}

const copyCode = document.getElementById('copy-code');
let resetCodeLabel;
copyCode.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('*225#');
    copyCode.textContent = 'Copied! Paste into your keypad.';
  } catch {
    copyCode.textContent = 'Type *225# on your keypad.';
  }
  clearTimeout(resetCodeLabel);
  resetCodeLabel = setTimeout(() => { copyCode.textContent = 'Copy *225#'; }, 4000);
});
