# String Calculator - WCAG AAA Accessible React Application

## Overview

A fully accessible string calculator built with React 19, TypeScript, and Vitest, following **WCAG AAA** accessibility guidelines and **Test-Driven Development (TDD)** principles.

## Features

### String Calculator Functionality
- ✅ Empty string returns 0
- ✅ Single and multiple number addition
- ✅ Comma-separated values: `1,2,3` → 6
- ✅ Newline delimiter support: `1\n2,3` → 6
- ✅ Custom single-char delimiter: `//;\n1;2` → 3
- ✅ Custom multi-char delimiter: `//[***]\n1***2` → 3
- ✅ Multiple custom delimiters: `//[*][%]\n1*2%3` → 6
- ✅ Negative number validation with descriptive errors
- ✅ Numbers > 1000 are ignored

### WCAG AAA Accessibility Features

#### Semantic HTML & Structure
- `<main>` landmark for primary content
- Proper heading hierarchy (h1)
- Semantic `<form>`, `<label>`, `<button>` elements
- Skip-to-content link for keyboard users

#### ARIA Attributes
- `aria-label` on interactive elements
- `aria-describedby` for input instructions
- `aria-invalid` and `aria-errormessage` for validation
- `aria-live="polite"` for result announcements
- `aria-live="assertive"` for error alerts
- `aria-required` on required fields

#### Color & Contrast
- **7:1 contrast ratio** (WCAG AAA)
- Black text (#000) on white background (#fff)
- High contrast error/success states
- Dark mode support via `prefers-color-scheme`

#### Keyboard Navigation
- Full keyboard accessibility (Tab, Enter)
- Ctrl+Enter shortcut for form submission
- Visible focus indicators (3px outline)
- Skip link for bypassing navigation

#### Focus Management
- Automatic focus on results/errors
- Programmatic focus with `useRef` and `useEffect`
- Clear focus styles on all interactive elements

#### Additional Features
- Reduced motion support via `prefers-reduced-motion`
- High contrast mode support
- Print-friendly styles
- Responsive design

## Getting Started

### Installation

```bash
git clone https://github.com/incubyte/react-a11y-project.git
cd react-a11y-project
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Testing

```bash
npm test
```

## Test Coverage

- **25 tests total** (all passing)
- **11 unit tests** for string calculator logic
- **14 component tests** for UI and accessibility

### Unit Tests
- Basic functionality (empty, single, multiple numbers)
- Delimiter support (comma, newline, custom)
- Validation (negative numbers, >1000)

### Component Tests
- Rendering (headings, images, forms, buttons)
- Functionality (calculations, errors, keyboard shortcuts)
- Accessibility (ARIA labels, live regions, focus management)

## Development Approach

This project was built using **Test-Driven Development (TDD)**:

1. **RED**: Write failing tests first
2. **GREEN**: Implement minimal code to pass tests
3. **REFACTOR**: Improve code while keeping tests green
4. **COMMIT**: Commit after each successful cycle

## Project Structure

```
src/
├── App.tsx              # Main React component
├── App.css              # Accessible styles
├── App.test.tsx         # Component tests
├── stringCalculator.ts  # Calculator logic
├── stringCalculator.test.ts  # Unit tests
└── test/
    └── setup.ts         # Test configuration
```

## Accessibility Testing

### Manual Testing
- ✅ Keyboard navigation (Tab, Enter, Ctrl+Enter)
- ✅ Screen reader compatibility (NVDA, JAWS, VoiceOver)
- ✅ Color contrast verification
- ✅ Focus indicator visibility

### Automated Testing
- ✅ ARIA attribute validation
- ✅ Semantic HTML structure
- ✅ Live region announcements

## Technologies

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Vitest** - Testing framework
- **Testing Library** - Component testing
- **CSS3** - Accessible styling

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Screen readers (NVDA, JAWS, VoiceOver)

## License

MIT
