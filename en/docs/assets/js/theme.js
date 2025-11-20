/**
 * Copyright (c) 2023-2025, WSO2 LLC. (https://www.wso2.com).
 *
 * WSO2 LLC. licenses this file to you under the Apache License,
 * Version 2.0 (the "License"); you may not use this file except
 * in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied. See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

// Function to expand navigation parent categories
function expandNavigationParents() {
  const activeNavItems =
    document.querySelectorAll('.md-nav__list > .md-nav__item.md-nav__item--active.md-nav__item--nested');

  // Add a class to content tabs that has multiple child elements rather than a code block
  document.querySelectorAll('.tabbed-content').forEach(tabbedContent => {
    const tabbedBlocks = Array.from(tabbedContent.querySelectorAll('.tabbed-block'));

    // Check if each .tabbed-block has more than 1 child or if its immediate child is not .highlight
    const shouldAddClass = tabbedBlocks.some(tabbedBlock =>
      tabbedBlock.children.length > 1 || !tabbedBlock.firstElementChild.classList.contains('highlight')
    );

    if (shouldAddClass) {
      tabbedContent.classList.add('tab_with_no_code');
    }
  });

  // Toggle active state of nested nav items
  if (activeNavItems) {
    activeNavItems.forEach((item) => {
      const checkbox = item.querySelector('input[type="checkbox"].md-nav__toggle.md-toggle');

      if (checkbox) {
        checkbox.checked = true;
      }
    });
  }

  // Find and expand all parent categories of the currently active page
  // Select the visible active link in the primary sidebar (not the hidden one)
  const sidebar = document.querySelector('.md-sidebar--primary');
  const activeLinks = sidebar ? sidebar.querySelectorAll('.md-nav__link--active') : [];
  const activeLink = Array.from(activeLinks).find(link => {
    const style = window.getComputedStyle(link);
    return style.display !== 'none' && link.offsetHeight > 0;
  });

  if (activeLink) {
    // Traverse up the DOM tree to find all parent nav items
    let currentElement = activeLink.closest('.md-nav__item');

    while (currentElement) {
      // Find the parent nav item (if it exists)
      const parentNav = currentElement.closest('.md-nav');
      if (parentNav) {
        const parentNavItem = parentNav.closest('.md-nav__item--nested');

        if (parentNavItem) {
          // Find and check the checkbox to expand this parent
          const parentCheckbox = parentNavItem.querySelector(':scope > input[type="checkbox"].md-nav__toggle.md-toggle');

          if (parentCheckbox) {
            parentCheckbox.checked = true;
          }

          // Also update aria-expanded attribute on the nested nav element
          const nestedNav = parentNavItem.querySelector(':scope > .md-nav');
          if (nestedNav) {
            nestedNav.setAttribute('aria-expanded', 'true');
          }

          // Move up to the next parent
          currentElement = parentNavItem;
        } else {
          // No more parents
          break;
        }
      } else {
        // No more parents
        break;
      }
    }

    // Scroll the active link into view, centered in the sidebar viewport
    // Wait for Material's positioning to complete before scrolling
    setTimeout(() => {
      const scrollWrap = sidebar.querySelector('.md-sidebar__scrollwrap');
      if (scrollWrap) {
        // Calculate the position to scroll to center the active link
        const linkRect = activeLink.getBoundingClientRect();
        const scrollWrapRect = scrollWrap.getBoundingClientRect();
        const linkTopRelativeToScrollWrap = linkRect.top - scrollWrapRect.top;
        const scrollWrapHeight = scrollWrap.clientHeight;
        const linkHeight = linkRect.height;

        // Calculate scroll position to center the link
        const currentScroll = scrollWrap.scrollTop;
        const targetScrollTop = currentScroll + linkTopRelativeToScrollWrap - (scrollWrapHeight / 2) + (linkHeight / 2);

        // Smooth scroll to the target position
        scrollWrap.scrollTo({
          top: targetScrollTop,
          behavior: 'smooth'
        });

        // Show scrollbar after scrolling is complete
        setTimeout(() => {
          sidebar.classList.add('nav-ready');
        }, 400);
      }
    }, 300);
  } else {
    // No active link, just show scrollbar after a short delay
    setTimeout(() => {
      sidebar.classList.add('nav-ready');
    }, 300);
  }
}

// Run on initial page load
document.addEventListener('DOMContentLoaded', expandNavigationParents);

// Handle Material for MkDocs instant loading navigation
if (typeof location$ !== "undefined") {
  location$.subscribe(expandNavigationParents);
}

// Set last vsited valid page in session storage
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

// Header scroll behavior - show page title and hide site title on scroll
function handleHeaderScroll() {
  const header = document.querySelector('[data-md-component="header"]');
  const scrollThreshold = 50; // Pixels to scroll before triggering the change

  if (!header) return;

  function updateHeader() {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('md-header--scrolled');
    } else {
      header.classList.remove('md-header--scrolled');
    }
  }

  // Initial check
  updateHeader();

  // Listen to scroll events
  window.addEventListener('scroll', updateHeader, { passive: true });
}

// Run on initial page load
document.addEventListener('DOMContentLoaded', handleHeaderScroll);

// Handle Material for MkDocs instant loading navigation
if (typeof location$ !== "undefined") {
  location$.subscribe(handleHeaderScroll);
}
