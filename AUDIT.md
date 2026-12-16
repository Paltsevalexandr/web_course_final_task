# Issues

## Issue 1 - done

- **What:** Weather is not loading.
- **Where:** app.js line 100-107
- **Evidence:** screenshot #1.png
- **Who it affects:** anyone who using website
- **Root cause:** There are two errors in the console:
    - `app.js:100 Uncaught (in promise) TypeError: Failed to fetch`
    - `Mixed Content: The page at 'https://paltsevalexandr.github.io/web_course_final_task/' was loaded over HTTPS, but requested an insecure resource 'http://api.open-meteo.com/v1/forecast?latitude=43.65&longitude=-79.38&current=temperature_2m'. This request has been blocked; the content must be served over HTTPS`

    Need to change url in fetch function to `https://api.open-meteo.com/v1/...`
    - Also first need to add second `.then` to return result of `response.json()`, otherwise data always is a Promise;
    - Also `.catch()` block is missing;

- **Severity:** High

## Issue 2 - done

- **What:** RSVP link element is a div, but semanticaly is a link
- **Where:** app.js, line 49
- **Evidence:** screenshot #2.png
- **Who it affects:** anyone who uses screenreader
- **Root cause:** tag should be done as `<a>` tag, not `<div>`
- **Severity:** Low

## Issue 3 - done

- **What:** searching for "pottery" returns no results; "Pottery" works.
- **Where:** js/app.js, line 72, the search input listener
- **Evidence:** screenshot #3.1.png, #3.2.png
- **Who it affects:** anyone who types in lowercase, which is most people on phones
- **Root cause:** `includes()` compares case-sensitively; the text isn't converted with `toLowerCase()` first
- **Severity:** Medium (the feature works, but most people searching will see no results)

## Issue 4 - done

- **What:** On screen size less than 1150px the layout doesn't fill all the space and looks broken
- **Where:** style.css - there are no media queries to adjust layout to small screens. Styles should be done following "mobile first" principle
- **Evidence:** screenshot #4.1.png, #4.2.png
- **Who it affects:** anyone who is using small screen with size less than 1140px
- **Root cause:** missing media queries
- **Severity:** Medium

## Issue 5 - done

- **What:** Click on filters buttons doesn't work as expected - sometimes list of events is empty
- **Where:** app.js, lines 80-96
- **Evidence:** screenshot #5.png
- **Who it affects:** anyone who is using filters
- **Root cause:** filters are not applied properly
- **Severity:** Medium

## Issue 6 - done

- **What:** email input has type "text", there is no validation for email in the form (it can be empty or have any value)
- **Where:** app.js, lines 109-128; index.html line 41
- **Evidence:**
- **Who it affects:** anyone who is using form
- **Root cause:** add validation for email in app.js; in index.html: change type of input to "email", add `required` attribute
- **Severity:** Medium (user can send any information instead of email)

## Issue 7 - done

- **What:** there is no link on the logo in the header
- **Where:** index.html, line 11
- **Evidence:** screenshot #7.png
- **Who it affects:** anyone who is using website
- **Root cause:** there is no `<a>` element around logo in the header
- **Severity:** Low

## Issue 8 - done

- **What:** there is no `<meta name="viewport" content="width=device-width, initial-scale=1.0" />` in the head of html
- **Where:** index.html, `<head>` element
- **Evidence:** screenshot #8.png
- **Who it affects:** anyone who is using small screen
- **Root cause:** missing `<meta name="viewport" content="width=device-width, initial-scale=1.0" />`
- **Severity:** Medium

## Issue 9 - done

- **What:** navigation items in menu in the header are divs, not links
- **Where:** index.html, lines 14-16
- **Evidence:** screenshot #9.png
- **Who it affects:** anyone who is using screenreader
- **Root cause:** change navigation to list (`<ul>`) with `<li>` and `<a>` tags inside
- **Severity:** Medium

## Issue 10 - done

- **What:** there are more than 2 `<h1>` elements on the page
- **Where:** index.html, line 12, 23
- **Evidence:** screenshot #10.png
- **Who it affects:** anyone who is using screenreader
- **Root cause:** change tag in the header to `<h2>`
- **Severity:** Medium

## Issue 11 - done

- **What:** API key is displayed in the console (DevTools)
- **Where:** app.js, line 6
- **Evidence:** screenshot #11.png
- **Who it affects:** any malicious individuals who might want to use API key
- **Root cause:** remove line 6 completely, move API key to the backend
- **Severity:** High

## Issue 12

- **What:** all the variables are declared with `var`, not `let` or `const` keyword
- **Where:** app.js
- **Evidence:** screenshot #12.png
- **Who it affects:** might lead to unexpected errors in the code
- **Root cause:** using `var` instead of `let` and `const`
- **Severity:** Low

## Issue 13 - done

- **What:** there is no `lang` attribute in the `<html>` tag
- **Where:** index.html, line 2
- **Evidence:** screenshot #13.png
- **Who it affects:** anyone who is using screenreader
- **Root cause:** missing `lang="en"` attribute to the `<html>` tag
- **Severity:** Medium

## Issue 14 - done

- **What:** missing `<label>` tags for the form elements
- **Where:** index.html, lines 40-43
- **Evidence:** screenshot #14.png
- **Who it affects:** anyone who is using screenreader
- **Root cause:** missing labels for `<input>`, `<select>` and `<textarea>` elements
- **Severity:** Medium

## Issue 15 - done

- **What:** missing `alt` attribute in logo
- **Where:** index.html, line 11
- **Evidence:**
- **Who it affects:** anyone who is using screenreader, or when img wasn't loaded for any reason
- **Root cause:** missing `alt` attribute
- **Severity:** Medium

## Issue 16 - done

- **What:** missing semantic tags
- **Where:** across the index.html
- **Evidence:**
- **Who it affects:** anyone who is using screenreader
- **Root cause:** using divs instead of corresponding semantic tags (`<header>`, `<main>`, `<footer>`, `<section>`)
- **Severity:** Medium

## Issue 17 - done

- **What:** missing `e.preventDefault()` on form submit event, so page reloading after submit
- **Where:** app.js, line 111
- **Evidence:**
- **Who it affects:** anyone who submitting form
- **Root cause:** missing `e.preventDefault()` to prevent page reload
- **Severity:** High (form is submitted regardless of validation in the JS)

## Issue 18 - done

- **What:** `if ((ev.spotsLeft = 0))` is assignment, not comparison, so status will be "Full" for all the events
- **Where:** app.js line 38
- **Evidence:** screenshot #18.png
- **Who it affects:** anyone who is using website
- **Root cause:** using assignment operator (`=`) instead of comparison (`===`)
- **Severity:** High

## Issue 19 - done

- **What:** `localStorage.setItem('rsvps', rsvps)` save object, not string
- **Where:** app.js line 125
- **Evidence:** screenshot #19.png
- **Who it affects:** anyone who is using website
- **Root cause:** missing `JSON.stringify(rsvps)` to convert data to string and `try/catch` around line 125
- **Severity:** High

## Issue 20 - done

- **What:** insert text from user as `innerHTML`
- **Where:** app.js, line 127
- **Evidence:**
- **Who it affects:** anyone who is using website
- **Root cause:** using `innerHTML` instead of `textContent`
- **Severity:** High

## Issue 21 - done

- **What:** using inline JS code
- **Where:** app.js, line 49
- **Evidence:**
- **Who it affects:** everyone who is using website
- **Root cause:** if id is not number, it will cause error;
- **Severity:** High

## Issue 22 - done

- **What:** missing message "Nothing is found" when search returns empty list
- **Where:** app.js, line 32-53 (`renderEvents`)
- **Evidence:** screenshot #22.png
- **Who it affects:** anyone who is using search
- **Root cause:** missing message "Nothing is found" when search returns empty list
- **Severity:** High

# Lighthouse Score

- Performance - 77
- Accessibility - 56
- Best Practices - 73
- SEO - 82
