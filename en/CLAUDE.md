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

#### Template Changes
- **Home page template**: `theme/material/templates/home-page.html` for custom landing page
- **Layout variants**: Use existing templates in `theme/material/templates/` for different page layouts
- **Base template**: Avoid editing `base.html` directly as it's auto-generated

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

This repository focuses on providing comprehensive documentation for WSO2 Integrator: BI with a user-friendly, searchable interface and custom theming that aligns with WSO2's brand guidelines.