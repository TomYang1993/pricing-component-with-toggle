# Frontend Mentor - Pricing component with toggle solution

This is a solution to the [Pricing component with toggle challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/pricing-component-with-toggle-8vPwRMIC). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the component depending on their device's screen size
- Control the toggle with both their mouse/trackpad and their keyboard

### Links

- Solution URL: [GitHub Repository](https://github.com/yourusername/pricing-component-with-toggle)
- Live Site URL: [Live Site](https://yourusername.github.io/pricing-component-with-toggle)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Mobile-first workflow
- Vanilla JavaScript

### What I learned

I learned how to create a custom toggle switch using CSS and how to use JavaScript to toggle between different pricing states.

```css
.switch {
  position: relative;
  display: inline-block;
  width: 56px;
  height: 32px;
}
```

```js
toggle.addEventListener('change', () => {
  if (toggle.checked) {
    // Monthly view
    monthlyPrices.forEach(price => price.classList.remove('hidden'));
    annuallyPrices.forEach(price => price.classList.add('hidden'));
  }
});
```

## Author

- Website - [Tom Yang](https://www.tomyang.com)
- Frontend Mentor - [@tomyang](https://www.frontendmentor.io/profile/tomyang)
