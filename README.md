# Todo App

A simple todo list built with HTML, CSS and vanilla JavaScript.

## Features

- Add a task with the Add button or the Enter key
- Empty tasks (or only spaces) are rejected
- The list redraws from a `tasks` array after every change
- Clean, centered card layout

## Tech Used

- HTML5
- CSS3 (Flexbox)
- JavaScript (ES6+, DOM, events)

## How to Run

1. Clone the repository:
   ```
   git clone https://github.com/shreyashjadhav8735/YOUR-REPO-NAME.git
   ```
2. Open the folder.
3. Open `index.html` in any browser. No installation needed.

## Project Structure

```
todo-app/
├── index.html   # page structure
├── style.css    # styling
└── app.js       # app logic
```

## How It Works

The tasks live in one array (the state). A `render()` function clears the list and draws one `<li>` per task. Every action changes the array without mutating it (using the spread operator), then calls `render()` again.

## What I Learned

- Form submit handling with `preventDefault()`
- Keeping state in an array and rendering from it
- Updating arrays without mutation (spread operator)
- Creating DOM elements with JavaScript
- Git and GitHub workflow

## Future Improvements

- [ ] Mark a task as done (toggle)
- [ ] Delete a task
- [ ] Save tasks with `localStorage`
- [ ] Edit a task

## Author

Shreyash Jadhav
[GitHub](https://github.com/shreyashjadhav8735)
