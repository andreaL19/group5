const express = require('express');
const cors = require('cors');
const { MongoClient, ObjectId } = require('mongodb');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection string
const url = 'mongodb+srv://todoUser:todoPass123@verycoldbeans.imauego.mongodb.net/?retryWrites=true&w=majority&appName=verycoldbeans';
const client = new MongoClient(url);

// Database name
const dbName = 'todoDB';

async function run() {
  try {
    await client.connect();
    console.log("✅ Connected to MongoDB");

    const db = client.db(dbName);
    const tasksCollection = db.collection('tasks');

    // Add a new task
    app.post('/tasks', async (req, res) => {
      const task = { task: req.body.task, createdAt: new Date() };
      const result = await tasksCollection.insertOne(task);
      res.json({ _id: result.insertedId, ...task });
    });

    // Get all tasks
    app.get('/tasks', async (req, res) => {
      const tasks = await tasksCollection.find().toArray();
      res.json(tasks);
    });

    // Delete a task by ID
    app.delete('/tasks/:id', async (req, res) => {
      const { id } = req.params;
      await tasksCollection.deleteOne({ _id: new ObjectId(id) });
      res.json({ message: 'Task deleted' });
    });

    // Start the Express server
    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
    });

  } catch (err) {
    console.error("❌ Error starting server:", err);
  }
}

run();
