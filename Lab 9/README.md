# Lab 9 - Course Management

From the VS Code terminal, open the Lab 9 folder with `cd "Lab 9"`.
Run `npm ci` if the dependencies are missing. Use Node 22 or 24.

Run `npm run demo` and open http://127.0.0.1:5009.
This starts MongoDB locally and saves the data in .data.
If you already have MongoDB on port 27017, you can use `npm start` instead.

## Try it

1. Create a course. Leave enrollment blank and check that it becomes 0.
2. Click List all courses, then View to get one course by ID.
3. Edit the price from 350 to 275, save and refresh.
4. Delete the course and check the list again.

## Files

- server.js connects to MongoDB and sends /courses requests to the router.
- models/Course.js defines the six fields and their rules.
- routes/courses.js handles GET, POST, PATCH and DELETE.
- public contains the form used to try the API.

Run `npm test` to check all five endpoints in a separate test database.
