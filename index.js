
// const express = require('express');
// const cors = require('cors');
// require('dotenv').config();
// const { MongoClient, ServerApiVersion } = require('mongodb');
// const app = express();
// const port = process.env.PORT || 3000;

// app.use(cors());
// app.use(express.json());

// // MongoDB connection string
// const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.dzmpelq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// // Create MongoClient
// const client = new MongoClient(uri, {
//   serverApi: {
//     version: ServerApiVersion.v1,
//     strict: true,
//     deprecationErrors: true,
//   }
// });

// // Connect to MongoDB
// async function run() {
//   try {
//     await client.connect();

//     // const recipesCollections= client.db('recipeDB').collections('recipes');
//     await client.db("admin").command({ ping: 1 });
//     console.log("Pinged your deployment. You successfully connected to MongoDB!");
//   } catch (error) {
//     console.error("Error connecting to MongoDB", error);
//   }
// }
// run().catch(console.dir);

// // POST /recipes - To add a new recipe
// app.post('/recipes', async (req, res) => {
//   try {
//     const recipeData = req.body; // Get the recipe data from the request body

//     const db = client.db('recipesDB'); // Change the database name as needed
//     const collection = db.collection('recipes'); // Collection to store recipes

//     // Insert the new recipe into MongoDB
//     const result = await collection.insertOne(recipeData);
    
//     // Respond with success
//     res.status(201).json({ insertedId: result.insertedId });
//     res.send(result);
//   } catch (error) {
//     console.error('Error adding recipe:', error);
//     res.status(500).json({ error: 'Something went wrong' });
//   }
// });

// // GET / - Test route to check if server is running
// app.get('/recipes', async(req, res) => {
//   const result = await collection.find().toArray();
//   res.send(result);
//   res.send('Recipe is cooking');
// });

// // Start the server
// app.listen(port, () => {
//   console.log(`Recipe server is running on port ${port}`);
// });

const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { MongoClient, ServerApiVersion } = require('mongodb');
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// MongoDB connection string
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.dzmpelq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create MongoClient
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

// Connect to MongoDB
async function run() {
  try {
    await client.connect();
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } catch (error) {
    console.error("Error connecting to MongoDB", error);
  }
}
run().catch(console.dir);

// POST /recipes - To add a new recipe
app.post('/recipes', async (req, res) => {
  try {
    const recipeData = req.body; // Get the recipe data from the request body

    const db = client.db('recipesDB'); // Change the database name as needed
    const collection = db.collection('recipes'); // Collection to store recipes

    // Insert the new recipe into MongoDB
    const result = await collection.insertOne(recipeData);
    
    // Respond with success
    res.status(201).json({ insertedId: result.insertedId });
  } catch (error) {
    console.error('Error adding recipe:', error);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

// GET /recipes - To fetch all recipes
app.get('/recipes', async (req, res) => {
  try {
    const db = client.db('recipesDB'); // Access the database
    const collection = db.collection('recipes'); // Access the collection

    // Fetch all recipes from the collection
    const recipes = await collection.find().toArray();

    // Send the recipes as a response
    res.status(200).json(recipes);
  } catch (error) {
    console.error('Error fetching recipes:', error);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

// Start the server
app.listen(port, () => {
  console.log(`Recipe server is running on port ${port}`);
});
