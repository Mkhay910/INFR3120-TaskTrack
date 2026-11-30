# TaskTrack – Student Assignment Manager

## 1. Project Introduction

For my INFR3120 Assignment 3 project, I developed a web application called **TaskTrack**. The main purpose of this application is to help students keep track of their assignments, course work, and upcoming deadlines in one organized location.

In my opinion, one of the biggest challenges students face is keeping track of multiple assignments from different courses while making sure everything is completed and submitted on time. I wanted to create something simple and useful that could help students manage their academic responsibilities without having to rely on multiple documents, notes, or reminders.

My goal with TaskTrack was to build a functional web application that allows users to create, view, update, and delete assignment records through a user-friendly interface. I also wanted to gain more practical experience working with Node.js, Express.js, MongoDB, and server-side web development.

## 2. Project Objectives

The main objectives I wanted to achieve with TaskTrack were:

- Develop a working web application using Node.js and Express.js.
- Connect the application to a MongoDB Atlas database.
- Use Mongoose to create and manage database records.
- Allow users to add new assignments and store their information.
- Display existing assignments in an organized dashboard.
- Provide the ability to edit assignment information when changes are needed.
- Allow users to delete assignments that are no longer required.
- Create a simple interface that is easy to navigate.
- Practice using routes, models, views, and database operations.
- Understand how a web application can be deployed and made accessible online.

## 3. Main Features

### Assignment Dashboard

The dashboard allows users to view their existing assignments in one place. I wanted the information to be organized so students could quickly identify the assignments they need to work on.

### Add Assignments

Users can create new assignment records by entering information such as:

- Assignment title
- Course name
- Due date
- Description
- Assignment status

Once submitted, the information is stored in the MongoDB database.

### Edit Assignments

I included an editing feature so users can update assignment information when something changes. For example, users can correct an assignment title, change a due date, or update its description.

### Delete Assignments

Users can remove assignments they no longer need. I also included a confirmation step before deleting a record because I believe users should have an opportunity to confirm an action before permanently removing information.

### Database Integration

TaskTrack connects to MongoDB Atlas using Mongoose. This allows assignment information to be stored in a database instead of only being displayed temporarily on the website.

## 4. Technologies Used

The following technologies were used during development:

| Technology | Purpose |
|---|---|
| Node.js | Runs the application on the server. |
| Express.js | Handles application routing and server functionality. |
| EJS | Generates dynamic web pages using templates. |
| MongoDB Atlas | Stores assignment information in a cloud database. |
| Mongoose | Helps define database models and communicate with MongoDB. |
| HTML | Provides the structure of the web pages. |
| CSS | Controls the appearance and layout of the application. |
| dotenv | Loads environment variables from the `.env` file. |
| Git | Tracks changes made during development. |
| GitHub | Stores and manages the project repository. |

## 5. Database Design

For this project, I created a MongoDB database named `tasktrackDB`.

The application uses an `assignments` collection to store the assignment records.

Each assignment contains information such as:

- **Title:** The name of the assignment.
- **Course:** The course associated with the assignment.
- **Due Date:** The date the assignment is expected to be completed.
- **Description:** Additional information about the assignment.
- **Status:** The current status of the assignment.

I used a Mongoose model to define the structure of the assignment records. This makes it easier for the application to interact with MongoDB and perform database operations.

## 6. Application Structure

I organized the project into separate folders so that the different parts of the application would be easier to manage.

The main project files and folders include:

- `app.js` – Configures the Express application and connects the different components.
- `bin/www` – Starts the application server.
- `models/` – Contains the Mongoose database models.
- `routes/` – Contains the application routes.
- `views/` – Contains the EJS templates used to display the web pages.
- `public/` – Contains static files such as CSS stylesheets.
- `.env` – Stores environment variables, including the MongoDB connection string.
- `.gitignore` – Prevents sensitive and unnecessary files from being uploaded to GitHub.
- `package.json` – Contains project information, scripts, and dependencies.

I believe keeping the application organized this way makes the code easier to understand, maintain, and update.

## 7. How the Application Works

The general workflow of TaskTrack is:

1. A user opens the TaskTrack website.
2. The application displays the homepage.
3. The user navigates to the assignments section.
4. The application retrieves assignment records from MongoDB.
5. The user can add a new assignment through a form.
6. The application processes the submitted information and saves it to the database.
7. Users can edit existing records or delete records they no longer need.
8. The updated information is displayed through the application.
