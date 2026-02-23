# LIGHT CRM - Frontend Project Documentation

## 📁 Project Structure

```
light-crm-frontend/
├── html/
│   ├── components/              # Reusable HTML fragments
│   │   ├── sidebar.html         # Navigation sidebar component
│   │   ├── appbar.html          # Top navigation bar component
│   ├── login-page.html          # Login page
│   ├── manager.html             # Dashboard page
│   ├── settings.html            # Settings page
│   ├── product-inventory.html   # Product inventory page
│   ├── users-roles.html         # Users & roles management page
│   └── sales-pipeline.html      # Sales & pipeline page
│
├── css/
│   ├── common-styles.css        # Global styles, variables, and resets
│   ├── login-page.css           # Login page specific styles
│   ├── manager-page.css         # Dashboard page specific styles
│   ├── components/              # Component-specific styles
│   │   ├── sidebar.css          # Sidebar styles (collapsed/expanded, tooltips)
│   │   ├── topbar.css           # Appbar styles
│   │   ├── settings.css         # Settings page styles
│   │   └── products.css         # Product cards and placeholder styles
│
├── js/
│   ├── login-page.js            # Login page logic
│   ├── manager.js               # Fragment loader and dashboard initializer
│   ├── settings-page.js         # Settings page initializer
│   ├── components/              # Component modules (ES modules)
│   │   ├── sidebar.js           # Sidebar toggle, navigation, persistence
│   │   ├── products.js          # Product list rendering and drag-drop
│   │   └── settings.js          # Settings form handling
│
└── PROJECT_README.md            # This file
```

## 🎯 Key Features Implemented

### 1. **Component-Based Architecture**
- HTML fragments in `html/components/` included dynamically via `data-include` attributes
- Modular CSS (each component has its own stylesheet)
- ES modules for JavaScript components

### 2. **Navigation & Sidebar**
- Collapsible sidebar with smooth animations
- Persistent collapsed/expanded state (saved to `localStorage`)
- Active link highlighting based on current page
- Inline SVG icons (no external CDN dependencies)
- Tooltips for collapsed state
- Responsive rail layout on mobile

### 3. **Authentication**
- Login page with email/password validation
- Password visibility toggle with eye icon (CSS-based)
- Placeholder redirect to dashboard on login

### 4. **Settings Management**
- User profile (Display Name, Role, Avatar)
- Language preference (English/Turkish) — template-only
- All settings stored in `localStorage`
- Dedicated settings page with no appbar

### 5. **Dashboard & Product Management**
- Product inventory page with product cards
- Image placeholder for missing product images (modern SVG icon)
- Search functionality
- Drag-and-drop ready (JS hooks in place)

### 6. **Accessibility**
- ARIA attributes (`aria-expanded`, `aria-current`, `aria-label`)
- Semantic HTML
- Keyboard navigation support (sidebar links)
- Title attributes and tooltips for collapsed state
- High contrast colors

---

## 🔧 Development Workflow

### Running the Frontend

```bash
# Navigate to project root
cd light-crm-frontend

# Start HTTP server (required for modules to work)
python3 -m http.server 5501

# Open in browser
# http://127.0.0.1:5501/html/login-page.html
```

### Clearing Browser Cache

If CSS/JS changes don't appear:
- **Safari**: Press `Option + Command + R` (hard reload)
- **Chrome**: Press `Ctrl + Shift + R` or `Cmd + Shift + R`
- **Firefox**: Press `Ctrl + F5` or `Cmd + Shift + R`

---

## 💾 Local Storage Keys

The frontend uses these keys to persist user data:

| Key | Value | Purpose |
|-----|-------|---------|
| `lc_sidebar_collapsed` | `'true'` or `'false'` | Sidebar collapse state |
| `lc_displayName` | string | User's display name |
| `lc_role` | string | User's role (Admin, Manager, etc.) |
| `lc_lang` | `'en'` or `'tr'` | UI language preference |

---

## 🔗 Integration with Java Backend

### Fragment Inclusion (Static Preview)

Currently, fragments are loaded dynamically via JavaScript (`fetch` + `innerHTML`). For production with Java:

#### Using Thymeleaf (Spring Boot)
```html
<div th:include="components/sidebar :: sidebar"></div>
```

#### Using JSP
```html
<%@ include file="components/sidebar.jsp" %>
```

#### Using Apache SSI
```html
<!--#include virtual="components/sidebar.html" -->
```

### API Endpoints Required

The backend should provide these endpoints:

#### 1. **Authentication**
```
POST /api/auth/login
  Request: { username: string, password: string }
  Response: { token: string, user: { id, name, role, avatar } }
```

#### 2. **Settings**
```
GET /api/user/settings
  Response: { displayName, role, language, avatar }

PUT /api/user/settings
  Request: { displayName, role, language, avatar }
  Response: { success: boolean }
```

#### 3. **Products**
```
GET /api/products
  Query params: ?search=&page=&limit=
  Response: { products: [...], total: number }

POST /api/products
  Request: { name, sku, price, stock, imageUrl }
  Response: { id, ... }
```

#### 4. **Users & Roles**
```
GET /api/users
  Response: { users: [...], roles: [...] }

POST /api/users
  Request: { name, email, role }
  Response: { id, ... }
```

#### 5. **Sales Pipeline**
```
GET /api/sales/pipeline
  Response: { leads: [...], deals: [...], metrics: {...} }
```

---

## 🛠️ Component Details

### Sidebar (`html/components/sidebar.html`)

**Features:**
- 5 main navigation items (Dashboard, Products, Users, Sales, Settings)
- Logout button at footer (always visible or hidden when collapsed)
- Smooth collapse animation
- Tooltip labels on hover (collapsed state)
- Active link indicator with color change

**Related Files:**
- `css/components/sidebar.css`
- `js/components/sidebar.js`
- `localStorage` key: `lc_sidebar_collapsed`

**Usage in Backend:**
```html
<!-- Thymeleaf -->
<div th:include="components/sidebar :: sidebar"></div>

<!-- or JSP -->
<%@ include file="/components/sidebar.jsp" %>
```

---

### Settings Page (`html/settings.html`)

**Features:**
- Avatar placeholder
- Edit display name
- Role dropdown
- Language radio buttons (EN/TR)
- Save button with status feedback
- No appbar on this page (cleaner design)

**Data Persistence:**
- All data saved to `localStorage`
- Backend integration: POST to `/api/user/settings`

**Related Files:**
- `css/components/settings.css`
- `js/components/settings.js`
- `js/settings-page.js`

---

### Product Cards (`css/components/products.css`)

**Features:**
- Responsive grid layout
- Image with fallback SVG placeholder
- SKU, stock, and price display
- "Add to Customer" button
- Drag-and-drop ready

**Image Fallback:**
- If `imageUrl` is missing or 404s, shows a modern SVG icon
- No broken image placeholders

---

## 📱 Responsive Design

- **Mobile-first approach**
- Sidebar collapses to a rail on smaller screens
- Main content area expands to fill available space
- Tested on iPhone, iPad, and desktop

---

## 🎨 Color Scheme & Typography

Defined in `css/common-styles.css`:

**Primary Colors:**
- Brand Blue: `#0a84ff`
- Success: `#0f9e64`
- Error: `#d23e3e`

**Typography:**
- Font family: System font stack
- Heading: 600-700 weight
- Body: 400-500 weight
- Monospace (if needed): `'Monaco', 'Courier New'`

---

## ✅ Testing Checklist

- [ ] Login functionality
- [ ] Sidebar collapse/expand persists across pages
- [ ] All navigation links work
- [ ] Settings save and restore on reload
- [ ] Product cards display correctly
- [ ] Password visibility toggle works
- [ ] Responsive design on mobile
- [ ] No console errors
- [ ] Keyboard navigation works (Tab, Enter)
- [ ] Accessibility: screen reader friendly

---

## 🚀 Next Steps for Backend Integration

1. **Replace localStorage with API calls:**
   - Settings page: POST data to `/api/user/settings`
   - User preferences: Fetch from `/api/user/profile`

2. **Implement real product fetching:**
   - Replace hardcoded `productData` array with API call to `/api/products`
   - Add pagination and filtering

3. **Add authentication token handling:**
   - Store JWT token after login
   - Include token in API request headers

4. **Implement server-side fragment inclusion:**
   - Remove `includeFragments()` JavaScript
   - Use Thymeleaf/JSP includes instead

5. **Add form validation & error handling:**
   - Show validation messages from server
   - Handle error responses gracefully

---

## 📝 Notes for Developers

- **Module Imports:** All JS must be served over HTTP(S) for ES modules to work
- **Cache Issues:** Use hard reload if CSS/JS changes don't appear
- **localStorage Fallback:** All features work without localStorage (graceful degradation)
- **Browser Support:** Modern browsers (Chrome 90+, Safari 14+, Firefox 88+)
- **Keyboard Support:** Tab navigation fully supported; Enter/Space on buttons

---

## 📞 Support

For issues or questions about the frontend structure, refer to individual component files for inline comments.

---

**Last Updated:** December 12, 2025
**Version:** 1.0.0
