# Frontend Mentor - Pod-request-access-landing-page solution

This is a solution to the [Pod-request-access-landing-page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/pod-request-access-landing-page-eyTmdkLSG). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshots](#screenshots)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
    - [Achievements](#achievements)
    - [Challenges](#challenges)
    - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)  
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:
- Receive an error message when the form is submitted if:
  - The Email address field is empty should show "Oops! Please add your email"
  - The email is not formatted correctly should show "Oops! Please check your email"
- View the optimal layout depending on their device's screen size
- See hover states for interactive elements

### Screenshots

#### Mobile default
![Screenshot](./images/mobile-default.jpg)
#### Mobile error
![Screenshot](./images/mobile-error.jpg)
#### Tablet default
![Screenshot](./images/tablet-default.jpg)
#### Tablet error
![Screenshot](./images/tablet-error.jpg)
#### Desktop default
![Screenshot](./images/desktop-default.jpg)
#### Desktop error
![Screenshot](./images/desktop-error.jpg)

### Links

- Solution URL: [GitHub repo](https://github.com/Acemeistre/FEM_Pod-request-access-landing-page/)
- Live Site URL: [Live site](https://acemeistre.github.io/FEM_Pod-request-access-landing-page/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- JavaScript

### What I learned

#### Achievements
- Used the `<picture>` element and `<source>` media queries to serve different host images for mobile, tablet, and desktop—turning a dark-tinted mobile background into an overlapping hero cutout on larger screens.
- Used Flexbox order to flip the positions of the signup form and podcast logos between mobile and tablet, and merged the separate input and button into a single pill-shaped bar on wider viewports.
- Set up custom properties for colors and spacing, used color-mix() for the 50% white button hover wash, and attached the decorative green dot pattern to the image container with a ::after pseudo-element.

#### Challenges
- Moving the host image from a full-screen mobile background to a top-right corner cutout on tablet—and then a vertically centered, overlapping layout on desktop—took a lot of trial and error to stop the image from clipping or drifting on wider screens.
- Because the four SVG partner logos all have different natural widths, trying to size them by width made them squish or overflow on narrow mobile screens. Switching to a uniform height with width: auto finally got them sitting neatly in a row.

#### Continued development
- Now that I've wrapped up the free Newbie challenges (bar a handful of the premium ones), I'm ready to move on to Frontend Mentor's Junior tier for tougher layouts and more involved JavaScript.
- I want to get more comfortable using CSS Grid for layered designs so asymmetrical layouts take less manual tweaking across in-between screen sizes.


### Useful resources
- [W3Schools](https://www.w3schools.com/html/default.asp) - Quick syntax reference for icon integration and CSS pseudo-classes like :focus-visible.
- [CSS-Tricks](https://css-tricks.com/snippets/css/a-guide-to-flexbox/) - Helpful visual guides for aligning responsive layouts with Flexbox and CSS Grid.
- [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide) - Go-to reference for semantic HTML form elements, accessibility attributes, and JavaScript validation.


### AI Collaboration

- Tools used - Google AI.
- Used for - debugging and brainstorming solutions.

## Author

- Website - [Glenn Niblett](https://acemeistre.github.io/Glenn-Portfolio/)
- Frontend Mentor - [@Acemeistre](https://www.frontendmentor.io/profile/Acemeistre)
- Twitter - [@Acemeistre](https://x.com/Acemeistre)
