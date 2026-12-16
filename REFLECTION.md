# Biggest challenge

 - **Event filters**

   The most difficult bug was the one with applying event filters.
   There is a `<span>` in the filter buttons with text. And when click is
   on the span, event bubbles to the button, and callback is called. But
   because callback is looking for the `data-category` attribute in the 
   `event.target`, and span doesn't have it, the list of displayed events
   becomes empty (there are no events with "undefined" category).
   I used `console.log()` to see what is the `event.target` and what is 
   the value of `data-category` it has. Once I understood that the event
   target is different from what I expected, I found the solution 
   (find the button closest to the span).

# Using AI

 - **Email validation**

   I used Claude Code to get regular expression for validating email.
   The prompt was "Give me a regular expression for validating email".