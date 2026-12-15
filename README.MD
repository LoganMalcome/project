# To-Do List App

A simple browser-based to-do list. Tasks can be added, completed, deleted, and automatically saved in the browser.

## How to Use

1. Open `index.html` in a modern web browser.
2. Enter a task in the text field.
3. Click **Add Task** or press **Enter** to add it to the list.
4. Click a task's text to mark it complete or incomplete.
5. Click **Delete** next to a task to remove it.

Tasks are stored with `localStorage`, so saved tasks remain available after refreshing or reopening the page.

## Code Overview

### `index.html`

Contains the page structure:

- `taskInput` — text field for entering a task
- `addTaskBtn` — button for adding tasks
- `taskList` — unordered list that displays tasks

### `app.js`

- `createTaskElement(task)` — creates a list item containing the task text and delete button.
- `saveTasks()` — saves task text and completion status to `localStorage`.
- `addTask()` — validates and adds a task, clears the input, and saves the list.
- `handleTaskListClick(event)` — delegates click handling to toggle completion or delete a task.
- `loadTasks()` — reads saved tasks when the page loads and adds them to the list.

The app also supports adding a task by pressing **Enter**.

### `style.css`

Defines the page layout and styles for the input, buttons, hover state, background, and font.

## Running the App

No build tools or dependencies are required. Open `index.html` directly in a browser, or serve the project folder with a local static-server tool.
