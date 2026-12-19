# personalwebpage
The JavaScript features added to this personal webpage make the site more interactive while keeping the code simple and easy to understand. The toggleLightMode() function uses DOM manipulation to switch the page theme by toggling a class on the body element. This shows how JavaScript can respond to user actions and change the appearance of a page without reloading it.

The typing effect in typeText() adds a dynamic visual element to the heading. It works by selecting a page element, adding one character at a time from a string, and using setTimeout() to control the typing speed. This feature demonstrates how timers, string methods, and DOM updates can work together to create a small animation.

The greeting and date functions show practical use of built-in JavaScript objects and logic. getGreeting() uses the Date object and if/else statements to choose an appropriate message based on the time of day, while showGreeting() displays that message with an alert. displayCurrentYear() automatically inserts the current year into footer elements using querySelectorAll() and forEach(), which helps keep the site content up to date.

Finally, scrollToTop() and toggleSection() improve usability and demonstrate reusable function design. scrollToTop() uses window.scrollTo() for smooth navigation back to the top of the page, and toggleSection() shows or hides content by changing an element’s display style. Overall, these features reflect a good foundation in core JavaScript concepts, including events, conditionals, functions, DOM selection, and browser APIs.
