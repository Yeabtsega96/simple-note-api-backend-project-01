const express = require("express");
const connectDB = require("./js/connection");
const notesRouter = require('./routes/noteRoutes');

require("dotenv").config();
const connectionString = process.env.DB_URI;
const port = process.env.PORT;

const app = express();

// json middleware
app.use(express.json());

// routes
app.use('/api/notes', notesRouter);

connectDB(connectionString)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(port, () =>
      console.log(`Server is listening on port ${port}...`),
    );
  })
  .catch((err) => console.log(err));



console.log("Note app setup");
