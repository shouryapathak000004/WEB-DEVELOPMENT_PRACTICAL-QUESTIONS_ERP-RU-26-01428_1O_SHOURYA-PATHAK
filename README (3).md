# Web Development Practicals

**Web Development: HTML, CSS and JavaScript (RU-100-01-00002-V2)**

**Submitted by:** Shourya Pathak (RU-26-01428)
Rungta International Skills University, Bhilai, CG · December 2026

## Table of contents
1. [Abstract](#1-abstract)
2. [Introduction](#2-introduction)
3. [Scope and objectives](#3-scope-and-objectives)
4. [System requirements](#4-system-requirements)
5. [Methodology](#5-methodology)
6. [Flowchart](#6-flowchart)
7. [Function design](#7-function-design)
8. [Implementation](#8-implementation)
9. [Testing](#9-testing)
10. [Conclusion](#10-conclusion)
11. [References](#11-references)

## 1. Abstract
This project is a set of five web development practicals built with HTML, CSS and JavaScript: a profile page, an event registration form, a student information card, a calculator and a portfolio website. No frameworks or installation are needed.

## 2. Introduction
HTML gives a web page its structure, CSS controls its appearance and JavaScript adds behaviour. The practicals apply these step by step, from a basic page to an interactive, responsive website.

## 3. Scope and objectives
The project covers page structure, forms and validation, styling, responsive layout, DOM events and loading JSON data. It does not include a server or database, so registration details are not stored.

Objectives:
- Build well-structured pages with HTML.
- Style them and adapt layouts to small screens with CSS.
- Add interactivity with JavaScript.
- Publish the work using GitHub and GitHub Pages.

## 4. System requirements
- **Hardware:** any computer that can run a modern web browser.
- **Software:** Chrome, Edge or Firefox, and a text editor such as VS Code.
- **Libraries:** none.

## 5. Methodology
Each practical was built in three layers (structure, style, behaviour) according to what it needed, then checked in the browser.

## 6. Flowchart
Calculator (Unit 4):

```mermaid
flowchart TD
  A([Click an operation]) --> B{Both numbers entered?}
  B -- No --> C[Ask for both numbers]
  B -- Yes --> D{Divide by zero?}
  D -- Yes --> E[Show: Cannot divide by zero]
  D -- No --> G[Calculate and show result]
```

## 7. Function design
| Function | Unit | Purpose |
|---|---|---|
| `add`, `subtract`, `multiply`, `divide` | 4 | Perform the arithmetic |
| `calculate(operation)` | 4 | Reads inputs, checks them and shows the result |
| Toggle click handler | 3 | Shows or hides the university name |
| `fillList(id, items)` | 5 | Fills a list from an array |

## 8. Implementation
| Unit | Practical | Folder |
|------|-----------|--------|
| 1 | Personal Profile Webpage | [Personal-Profile-Webpage](Personal-Profile-Webpage/) |
| 2 | Online Event Registration Page | [Online-Event-Registration-Page](Online-Event-Registration-Page/) |
| 3 | Responsive Student Information Card | [Responsive-Student-Information-Card](Responsive-Student-Information-Card/) |
| 4 | Interactive Simple Calculator | [Interactive-Simple-Calculator](Interactive-Simple-Calculator/) |
| 5 | Personal Portfolio Website | [Personal-Portfolio-Website](Personal-Portfolio-Website/) |

### Unit 1: Personal Profile Webpage
A simple HTML page with a name heading, an About Me paragraph with text formatting, and a numbered list of educational qualifications.

### Unit 2: Online Event Registration Page
A styled TechFest registration form with name, email, phone, date of birth, event category and terms fields. It uses built-in HTML validation and has Submit and Reset buttons.

### Unit 3: Responsive Student Information Card
A student card with a photo and course details. It has a hover effect, stacks on small screens, and uses JavaScript to show or hide the university name.

### Unit 4: Interactive Simple Calculator
Adds, subtracts, multiplies and divides two numbers using JavaScript. It handles empty inputs and division by zero.

### Unit 5: Personal Portfolio Website
A responsive portfolio with About Me, Education, Skills and Contact sections. Its details are loaded from `student.json`.

## 9. Testing
| Test | Result |
|---|---|
| Profile page shows the name and three qualifications | Pass |
| Empty form or 5-digit phone number is invalid | Pass |
| Correctly filled form is valid; Reset clears it | Pass |
| University name shows and hides | Pass |
| Student card stacks at 375 px width | Pass |
| 8 and 2: add 10, subtract 6, multiply 16, divide 4 | Pass |
| Divide by zero and empty input show messages | Pass |
| 0.1 + 0.2 shows 0.3 | Pass |
| Portfolio loads details from `student.json` | Pass |

## 10. Conclusion
The five practicals cover the basics of front-end development. Possible future work includes storing registrations on a server, adding calculator keyboard support and adding project details to the portfolio.

## 11. References
- [MDN Web Docs](https://developer.mozilla.org/)
- [GitHub Pages documentation](https://docs.github.com/en/pages)
- [Project repository](https://github.com/shouryapathak000004/WEB_DEVELOPMENT_PRACTICAL-QUESTIONS_ERP_RU-26-01428_1O_SHOURYA-PATHAK)

## How to run
Open the `index.html` file in any unit folder in a web browser. The portfolio reads `student.json` only when served, for example through GitHub Pages.

## Live portfolio
https://shouryapathak000004.github.io/WEB_DEVELOPMENT_PRACTICAL-QUESTIONS_ERP_RU-26-01428_1O_SHOURYA-PATHAK/Personal-Portfolio-Website/
