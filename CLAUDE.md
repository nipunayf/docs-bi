# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

This is the documentation repository for **WSO2 Integrator: BI**, a low-code integration solution built on Ballerina. The repository contains MkDocs-based documentation with a custom Material Design theme.

## Development Commands

### Local Development
```bash
# Start local development server
./serve.sh
# or
mkdocs serve

# Install dependencies
pip install -r requirements.txt
```

### Build Commands
```bash
# Build static site
mkdocs build

# Check for broken links
mkdocs build --strict

# Clean build directory
rm -rf site/
```

## Repository Structure

```
├── docs/                    # Main documentation content
│   ├── get-started/        # Getting started guides
│   ├── integration-guides/ # Implementation tutorials
│   ├── developer-guides/   # Development resources
│   ├── deploy/            # Deployment documentation
│   ├── observability-and-monitoring/ # Monitoring guides
│   └── references/        # Technical references
├── theme/                 # Custom Material theme
│   └── material/         # Theme customization files
│       ├── assets/       # CSS, JS, images, fonts
│       │   ├── css/      # Custom stylesheets
│       │   ├── js/       # JavaScript files
│       │   ├── images/   # Image assets
│       │   └── libs/     # Third-party libraries (FontAwesome, Oxygen icons)
│       ├── partials/     # Template components
│       │   ├── header.html     # Site header component
│       │   ├── nav.html        # Navigation sidebar component
│       │   ├── toc.html        # Table of contents component
│       │   ├── search.html     # Search component
│       │   └── content.html    # Main content wrapper
│       ├── templates/    # Page templates
│       │   ├── home-page.html    # Custom home page template
│       │   ├── base.html         # Base layout (auto-generated)
│       │   ├── no-left-sidebar.html  # Layout without left sidebar
│       │   ├── no-right-sidebar.html # Layout without right sidebar
│       │   ├── no-navbars.html      # Layout without any sidebars
│       │   ├── connectors.html     # Connectors-specific layout
│       │   ├── integrations.html   # Integrations-specific layout
│       │   ├── versions.html       # Version selection layout
│       │   └── 404.html           # Error page layout
│       ├── base.html       # Main base template
│       ├── main.html       # Main layout template
│       └── 404.html       # Not found page
├── mkdocs.yml            # Main configuration file
├── requirements.txt      # Python dependencies
└── serve.sh             # Development server script
```

## Documentation Architecture

### Content Organization
- **Home page**: Custom template (`templates/home-page.html`) with dynamic navigation cards
- **Navigation**: Hierarchical structure defined in `mkdocs.yml` with section grouping
- **Content flow**: Progressive from Get Started → Integration Guides → Developer Guides → Deploy → Monitor

### Key Configuration Files
- `mkdocs.yml`: Main site configuration, navigation, and theming
- `requirements.txt`: Python/MkDocs dependencies
- `theme/material/`: Custom Material Design theme extensions

### Theme Customization
The repository uses a heavily customized Material Design theme:

#### Template Hierarchy
- **Base template**: `base.html` (auto-generated from Material theme) defines the main layout structure with header, sidebars, and content areas
- **Layout blocks**: Key blocks include `site_nav`, `container`, `header`, `hero`, `tabs`, `main_block`, `content`, `footer`
- **Custom home page**: `templates/home-page.html` extends base.html and overrides specific blocks
  - Overrides `site_nav` block to hide left navigation sidebar on home page only
  - Overrides `container` block for custom full-width layout
  - Includes custom styles via `assets/css/home.css`

#### Home Page Layout Architecture
The home page uses a combined container approach with flexbox layout:
- **Main container**: `md-home-search-container` with gradient background (`md-home-gradient`)
- **Content wrapper**: `home-content-wrapper` using flexbox with horizontal layout
- **Left column**: `home-content-left` containing search prompt, search bar, and description
- **Right column**: `home-content-right` containing the main product image (`bi.webp`)
- **Responsive behavior**: Stacks vertically on mobile devices with centered content

#### Layout Variants
Multiple template variants available for different page types:
- `no-left-sidebar.html`: Pages without navigation sidebar
- `no-right-sidebar.html`: Pages without table of contents
- `no-navbars.html`: Pages without any sidebars
- `connectors.html`, `integrations.html`: Content-specific layouts

#### Asset Management
- **Custom CSS**: `theme/material/assets/css/theme.css`, `home.css`, `admonition.css`
- **JavaScript**: Custom scripts in `theme/material/assets/js/theme.js`
- **Third-party libraries**: FontAwesome 6.4.2, Oxygen UI icons 1.7.3
- **Images**: Logo, favicon, and home page background assets
- **Asset paths**: All images and media should be placed in `docs/assets/` for MkDocs to serve them properly

#### Image Asset Guidelines
- **Location**: All images must be in `docs/assets/` directory to be accessible via MkDocs
- **Reference syntax**: Use `{{base_path}}/assets/filename.ext` in Markdown content
- **Template syntax**: Use `{{ 'assets/filename.ext' | url }}` in Jinja2 templates
- **Root-level files**: Files in project root (e.g., `../bi.webp`) are not served by MkDocs by default

#### Navigation System
- **Primary navigation**: Hierarchical structure defined in `mkdocs.yml`
- **Home page cards**: Dynamic navigation cards with icon support and link resolution
- **Navigation components**: `partials/nav.html` for sidebar, `partials/toc.html` for page table of contents
- **Search integration**: Enhanced search with suggestions in `partials/search.html`

### Content Features
- **Admonitions**: Custom styling for notes, warnings, and tips
- **Code blocks**: Syntax highlighting with copy functionality
- **Tabs**: Alternative style tabbed content
- **Search**: Enhanced search with suggestions
- **Responsive design**: Mobile-optimized layout

## Content Guidelines

### File Structure
- All documentation files use `.md` extension
- Index files named `index.md` or `overview.md` for section landing pages
- Images stored in relative paths within each section

### Front Matter
- Home page uses custom template: `template: templates/home-page.html`
- Standard pages don't require front matter unless using specific features

### Internal Linking
- Use relative paths for internal links
- Navigation references in home page cards use pipe-separated format: `"Section|Subsection|Page Title"`

### Content Types
- **Tutorials**: Step-by-step guides with code examples
- **Conceptual docs**: Explanations of features and patterns
- **Reference docs**: Technical specifications and requirements
- **Deployment guides**: Platform-specific instructions

## Development Workflow

### Making Changes
1. Edit documentation files in `docs/` directory
2. Test locally with `./serve.sh`
3. Verify navigation and links work correctly
4. Build with `mkdocs build` to validate

### Adding New Sections
1. Create directory under `docs/`
2. Add `overview.md` or `index.md` as section landing page
3. Update navigation in `mkdocs.yml`
4. Add to home page cards if appropriate

### Theme Modifications

#### CSS Customizations
- **Main styles**: `theme/material/assets/css/theme.css` for overall site styling
- **Home page**: `theme/material/assets/css/home.css` for home page specific styles
- **Admonitions**: `theme/material/assets/css/admonition.css` for note/warning styling
- **Header**: `theme/material/assets/css/partials/_header.css` for header component styles
- **Color schemes**: `docs/assets/css/blue-palette-alt1.css` for theme color variables

#### Home Page CSS Architecture
Key CSS classes and their purposes:
- **`.home-content-wrapper`**: Flexbox container with `space-between` justification and `center` alignment
- **`.home-content-left`**: Flexible container (`flex: 1`) for text content
- **`.home-content-right`**: Fixed container (`flex-shrink: 0`) for image
- **`.description-content`**: Product description with optimized font size (`0.95rem`) and line height (`1.5`)
- **`.home-bg-logo`**: Main product image styling (400px width, responsive scaling)
- **`.md-home-gradient`**: Animated background gradient blob effect
- **Responsive breakpoints**: Tablet (≤1024px) and mobile (≤76.1875em) with stacked layouts

#### Home Page Template Customization Strategy
The home page uses a sophisticated template override approach:
- **Block-level customization**: Overrides specific Jinja2 blocks rather than entire templates
- **Selective hiding**: Disables navigation sidebar only on home page via `site_nav` block override
- **Container restructuring**: Replaces standard container with custom full-width layout
- **Asset integration**: Properly references CSS and image assets using MkDocs URL handling
- **Template inheritance**: Extends base template to maintain Material Design functionality

#### Template Changes
- **Home page template**: `theme/material/templates/home-page.html` for custom landing page
- **Layout variants**: Use existing templates in `theme/material/templates/` for different page layouts
- **Base template**: Avoid editing `base.html` directly as it's auto-generated

#### Header Component Architecture
The header component (`theme/material/partials/header.html`) contains:
- **Logo button**: `md-header__button md-logo` with site branding and optional site title
- **Navigation elements**: Search, theme toggle, language selection
- **Community links**: Social and community integration buttons
- **Source control**: Repository links and version information

#### Header Customization Insights
The header supports complex branding layouts within the logo container:
- **Logo button flexbox**: Uses `display: flex` with `align-items: center` for horizontal alignment
- **Multi-element branding**: Logo and text can be combined within `md-header__button md-logo`
- **Site title styling**: Custom class `md-header__site-title` for additional branding text
- **Responsive behavior**: Title text hidden on mobile (≤76.1875em) to save space
- **Layout principles**:
  - Logo image: `flex-shrink: 0` to maintain size
  - Site title: `margin-left: 0.5rem` for spacing from logo
  - Font weight: 400 (normal) for subtle, non-dominant appearance

#### Header CSS Styling System
The header uses a modular CSS approach with separate partial files:
- **Main header styles**: Located in `theme/material/assets/css/partials/_header.css`
- **Class hierarchy**: Uses Material Design naming conventions with `md-header__` prefix
- **Component-based styling**: Each header element has dedicated CSS classes
- **Responsive breakpoints**: Mobile-first approach with tablet and desktop adjustments
- **Color theming**: Integrates with Material Design color system through CSS variables

#### Component Modifications
- **Header component**: `theme/material/partials/header.html` for site header
- **Navigation components**: `theme/material/partials/nav.html`, `toc.html` for sidebar content
- **Search component**: `theme/material/partials/search.html` for search functionality

#### Block Override System
The theme uses Jinja2 template inheritance. To modify specific pages:
1. Identify the target block in `base.html` (e.g., `site_nav`, `container`, `content`)
2. Create custom template extending `base.html`
3. Override specific blocks as needed
4. Set page front matter to use custom template: `template: templates/custom-template.html`

## Deployment Considerations

### Build Process
- Site builds to `site/` directory
- All assets optimized and minified
- Navigation and search indexes generated automatically

### Version Management
- Configuration supports multi-version documentation
- Version selection handled through MkDocs plugins
- Current version marked as "Latest" in configuration

## Troubleshooting Common Issues

### Image Loading Problems
**Issue**: Images not displaying on the home page or other documentation pages
**Solution**:
1. Ensure images are placed in `docs/assets/` directory, not project root
2. Use correct reference syntax: `{{base_path}}/assets/filename.ext` in Markdown
3. Use template syntax: `{{ 'assets/filename.ext' | url }}` in Jinja2 templates
4. Verify file permissions and that images exist in the correct location

### CSS Changes Not Applying
**Issue**: Custom styles not appearing in the browser
**Solution**:
1. Clear browser cache and hard refresh (Ctrl+F5 or Cmd+Shift+R)
2. Check that CSS files are properly imported in the template
3. Verify CSS selector specificity and syntax
4. Ensure MkDocs development server is restarted after major changes

### Template Modifications
**Issue**: Changes to templates not taking effect
**Solution**:
1. Remember that `base.html` is auto-generated by Material theme
2. Use template inheritance to extend rather than modify base templates
3. Set correct front matter: `template: templates/custom-template.html`
4. Check Jinja2 syntax for template variables and includes

### Responsive Layout Issues
**Issue**: Layout breaking on mobile devices
**Solution**:
1. Test breakpoints at 1024px (tablet) and 76.1875em (mobile)
2. Use flexbox properties that adapt to container width
3. Ensure images have `max-width: 100%` for responsive scaling
4. Test both portrait and landscape orientations

### Navigation Expansion and Scrolling
**Issue**: Parent navigation categories collapse when viewing nested pages, or visual "flash" during page load
**Solution**:

#### Key Implementation Insights

**File Locations:**
- **Active JavaScript file**: `docs/assets/js/theme.js` (configured in `mkdocs.yml` as `extra_javascript`)
- **Custom CSS**: `theme/material/assets/css/theme.css`
- **Note**: There may be duplicate files in `theme/material/assets/js/` that are NOT served

**Navigation Architecture:**
- Material for MkDocs uses CSS checkbox-based navigation expansion
- Checkboxes with class `md-nav__toggle` control visibility of nested navigation items
- Configuration-based expansion via `expanded_navs` in `mkdocs.yml` (lines 378-390)
- Template logic in `theme/material/partials/nav-item.html` handles rendering

**Dual Approach to Navigation Expansion:**
1. **Configuration-based** (lines 40-47 in theme.js):
   - Automatically expands sections listed in `mkdocs.yml` under `expanded_navs`
   - Queries `.md-nav__item--active.md-nav__item--nested` and checks their checkboxes

2. **Active page parent expansion** (lines 49-92 in theme.js):
   - Traverses up DOM tree from active link using `closest('.md-nav__item--nested')`
   - Sets `checkbox.checked = true` and `aria-expanded = 'true'` for all parent items

**Preventing Visual Flash:**
- Remove setTimeout delays from expansion logic (run immediately on DOMContentLoaded)
- Add CSS to force active parent items to stay expanded:
  ```css
  .md-nav__item--active.md-nav__item--nested > .md-nav__toggle ~ .md-nav {
      display: block !important;
      max-height: none !important;
  }
  ```
- Hide scrollbar appearance (not scroll functionality) during initial load:
  ```css
  .md-sidebar--primary:not(.nav-ready) .md-sidebar__scrollwrap {
      scrollbar-width: none; /* Firefox */
      -ms-overflow-style: none; /* IE/Edge */
  }
  .md-sidebar--primary:not(.nav-ready) .md-sidebar__scrollwrap::-webkit-scrollbar {
      display: none; /* Chrome/Safari */
  }
  ```
- Add `nav-ready` class after positioning completes to show scrollbar

**Active Link Selection:**
- **Critical**: Multiple `.md-nav__link--active` elements exist (hidden mobile nav + visible sidebar)
- Must filter for visible link: `style.display !== 'none' && link.offsetHeight > 0`
- Select from `.md-sidebar--primary` to avoid mobile navigation

**Centering Active Link:**
- Scroll container is `.md-sidebar__scrollwrap`, NOT the document
- Calculate position using `getBoundingClientRect()` relative to scroll container
- Formula: `targetScroll = currentScroll + linkTopRelative - (containerHeight/2) + (linkHeight/2)`
- Use 300ms delay to let Material finish its positioning before scrolling
- **Constraint**: Links near top/bottom can't be perfectly centered (limited by scroll bounds)

**Timing Considerations:**
- Material for MkDocs initializes navigation after DOMContentLoaded
- Use `location$` observable for instant navigation (Material's router)
- Delays needed: 300ms for scroll (to avoid Material interference), 400ms for showing scrollbar

**Testing with Chrome MCP:**
```javascript
// Verify link is centered
const scrollWrap = document.querySelector('.md-sidebar--primary .md-sidebar__scrollwrap');
const activeLink = Array.from(scrollWrap.querySelectorAll('.md-nav__link--active'))
  .find(link => link.offsetHeight > 0);
const linkRect = activeLink.getBoundingClientRect();
const scrollWrapRect = scrollWrap.getBoundingClientRect();
const distanceFromCenter = Math.abs(
  (linkRect.top + linkRect.height/2) - (scrollWrapRect.top + scrollWrapRect.height/2)
);
console.log('Distance from center:', distanceFromCenter, 'px');
```

This repository focuses on providing comprehensive documentation for WSO2 Integrator: BI with a user-friendly, searchable interface and custom theming that aligns with WSO2's brand guidelines.