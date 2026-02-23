const express = require("express");
const dotenv = require("dotenv");

const connectDB = require("./js/connection");
const notesRouter = require('./routes/noteRoutes');

dotenv.config();

const app = express();

// constants
const connectionString = process.env.DB_URI;
const port = process.env.PORT || 3000;


// json middleware
app.use(express.json());

// routes
app.use('/api/notes', notesRouter);

// root routes
app.get('/', (req, res) => {
  res.status(200).send('📝 Notes API is running');
});

// connection to a database and starting the server function
const startServer = async () => {
   try {
    await connectDB(connectionString);
    console.log("✅ MongoDB connected");
    app.listen(port, () =>
      console.log(`Server is listening on port ${port}...`),
    );
   } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    process.exit(1);
   }
}
// start a server
startServer();
