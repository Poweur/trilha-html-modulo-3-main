# 🌐 Wikipedia Clone - Audi History

> 🔗 Live Project: [Click here to view the live site](https://poweur.github.io/trilha-html-modulo-3-main/)



## 📱 Mobile-First Responsiveness
The main challenge was building the layout using a Mobile-First approach, ensuring the interface layout doesn't break during screen resizing and remains fluid across all devices.

## 📐 CSS Grid & Position Sticky
During development, I faced issues with images and text overflowing their container boundaries. 
* **The Solution for Images:** I made the images responsive by setting `max-width: 100%` and `height: auto` in the CSS.
* **The Solution for Text:** I applied `overflow-wrap: break-word` to the content container to prevent text from leaking horizontally.
* **The Sticky Challenge:** I managed the communication between the CSS Grid layout and `position: sticky` on the sidebar by applying `align-self: start`, creating the necessary scrolling space within the parent element.

## 🌐 DOM Manipulation with JavaScript
To replicate the Wikipedia active-link behavior, I needed to make the sidebar links bold when clicked. 
The initial bug caused all buttons to stay bold simultaneously. To fix this, I used the `.forEach()` method to iterate through the link collection and perform a two-step logic:
1. Clean the active state of all links using `classList.remove('link-ativo')`.
2. Apply the bold effect exclusively to the clicked element using `classList.add('link-ativo')`.

## 📚 Useful Resources & References
* **[Wikipedia](https://pt.wikipedia.org/)** – The original platform used as the design and structural reference for this project.
* **[NVDA Screen Reader](https://www.nvaccess.org/download/)** – Used during development to test HTML semantic accessibility and ensure screen readers can navigate the content correctly.


