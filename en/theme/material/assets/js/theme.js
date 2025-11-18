const dropdown = document.querySelector('.md-header__version-select-dropdown');
const activeNavItems =
  document.querySelectorAll('.md-nav__list > .md-nav__item.md-nav__item--active.md-nav__item--nested');

if (dropdown) {
  document.addEventListener('click', function(event) {
    if (!dropdown.contains(event.target)) {
      dropdown.classList.remove('open');
    }
  });

  const dropdownLink = dropdown.querySelector('.dropdown-link');

  dropdownLink.addEventListener('click', function(event) {
    event.preventDefault();
    event.stopPropagation();
    dropdown.classList.toggle('open');
  });
}

document.querySelectorAll('.tabbed-content').forEach(tabbedContent => {
  const tabbedBlocks = Array.from(tabbedContent.querySelectorAll('.tabbed-block'));

  const shouldAddClass = tabbedBlocks.some(tabbedBlock =>
    tabbedBlock.children.length > 1 || !tabbedBlock.firstElementChild.classList.contains('highlight')
  );

  if (shouldAddClass) {
    tabbedContent.classList.add('tab_with_no_code');
  }
});

if (activeNavItems) {
  activeNavItems.forEach((item) => {
    const checkbox = item.querySelector('input[type="checkbox"].md-nav__toggle.md-toggle');

    if (checkbox) {
      checkbox.checked = true;
    }
  });
}

window.addEventListener("DOMContentLoaded", function () {
  fetch(window.location.href, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  }).then((response) => {
    if (response.status !== 404) {
      sessionStorage.setItem("lastValidPage", window.location.href);
    }
  });
});
