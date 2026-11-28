# React Quiz Arena: Answers

Name: Dan Erik F. Dalapo
GitHub username: DanDalapo

## Part B · Predict, then run
Write each answer BEFORE you run the code. Do not change an answer after you run it:
a wrong prediction with a correct explanation of what really happened still earns 1 point.

P1: B, because on the names column within the Network tab, there is only 2 appearances of the "question.json"
P2: B, because of the wrong callout for the "questions.json" which results to "Could not load the questions"
P3: C, because of the spelling mistake, the trace back for the dispatch() could not trigger.
P4: A, because of the file "Questions.jsx" which shows the correct answers when the user clicks one of the 4 options and shows red on the selected option if wrong and the rest of the options will be faded out.
P5: B, because of the focus() which triggers the Uncaught TypeError which cannot read the properties of the chosen null during the onClick() event
P6: B, because <Timer> only shows while status is 'active', so it disregards on the finish screen and React runs the effect's cleanup
P7: B, because it sets the interval to a faster tick resulting to a countdown of 2 seconds in every 1 second.
P8: B, because each useLocalStorage runs its own useState, so the two components have separate states
P9: C, because each of the letter of "Ana" being pressed,it re-renders the Leaderboard, and Strict Mode renders twice in development, so 3 × 2 = 6
P10: B, because the page goes blank and the console says it cannot read difficulty of null, moving <Header> outside <SettingsContext> makes useContext(SettingsContext) return null, so destructuring { difficulty } throws a TypeError and blanks the page.

## Part C · Bug hunt
For each bug: what you saw, why it happened, and how you fixed it.

Bug 1: Saw a blank page and a console error about too many re-renders. Happened because `onClick={giveBonus()}` invoked `giveBonus()` during render instead of passing a function reference, causing state updates to trigger an infinite re-render loop (breaking pure render / event handler rules). Fixed by changing it to `onClick={giveBonus}`.
Bug 2: Bug 2: Typing a letter in the player name box kicked focus out of the input so I had to click it again for the next letter. Happened because `NameField` was defined inside `PlayerCard`, creating a new component identity every render so React unmounted and remounted the input on each keystroke (breaking the rule against defining component functions inside other components). Fixed by moving `NameField` outside `PlayerCard` and passing `name` and `setName` as props.
Bug 3: Clicking "Bonus +5 XP" only added 1 XP instead of 5 XP. Happened because `setXp(xp + 1)` inside the loop closed over the stale `xp` value from that render on every iteration (breaking functional state updates when basing next state on previous state). Fixed by using `setXp((prev) => prev + 1)` in the loop.
Bug 4: Clicking "Earn a badge" did not immediately display the new badge. Happened because `badges.push(...)` mutated the state array directly and passed the same reference to `setBadges(badges)`, so React did not see a state change (breaking React's rule against mutating state). Fixed by using `setBadges((prev) => [...prev, `Badge ${prev.length + 1}`])`.
Bug 5: A `0` showed up under the buttons before any badges were earned. Happened because `{badges.length && ...}` evaluates to `0` when `badges.length` is `0`, and React renders `0` in the DOM (breaking safe conditional rendering with `&&`). Fixed by changing the condition to `{badges.length > 0 && ( ... )}`.