// Import the express module
const express = require("express"); //<- Old way of using import lol

//Create an instance of express
const app = express();

//Define a route
app.get("/", (req, res) => {
  res.send("Hello world");
});

//Start the server
const port = 3000;
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
