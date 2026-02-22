const express = require("express");
const connectDB = require("./js/connection");

require("dotenv").config();
const connectionString = process.env.DB_URI;
const port = process.env.PORT;

const app = express();

connectDB(connectionString)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(port, () =>
      console.log(`Server is listening on port ${port}...`),
    );
  })
  .catch((err) => console.log(err));

// get   api/notes         -- get all notes
// post  api/notes         -- create a note
// get   api/notes/:id     -- get a single note
// put/patch api/notes/:id -- update a note
// delete api/notes/:id    -- delete a note

console.log("Note app setup");
