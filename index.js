

const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { MongoClient, ObjectId, ServerApiVersion } = require('mongodb'); // Import ObjectId for querying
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
// POST /users - To save user data to the database
app.post('/users', async (req, res) => {
  try {
    const userData = req.body; // Get the user data from the request body

    const db = client.db('recipesDB'); // Change the database name as needed
    const collection = db.collection('users'); // Collection to store user data

    // Check if the user already exists based on their uid
    const existingUser = await collection.findOne({ uid: userData.uid });

    if (existingUser) {
      return res.status(400).json({ error: 'User already exists.' });
    }

    // Insert the new user data into MongoDB
    const result = await collection.insertOne(userData);
    
    // Respond with success
    res.status(201).json({ insertedId: result.insertedId });
  } catch (error) {
    console.error('Error saving user data:', error);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

app.post('/recipes', async (req, res) => {
  try {
    const { userId, ...recipeData } = req.body;
    console.log("Received new recipe data:", req.body); // Log incoming request body

    // Fetch the user details from the 'users' collection using userId
    const db = client.db('recipesDB');
    const usersCollection = db.collection('users');
    
    // Find the user by userId
    const user = await usersCollection.findOne({ uid: userId });

    if (!user) {
      return res.status(400).json({ error: 'User not found' });
    }

    // Add userName to the recipe data (from MongoDB user details)
    const newRecipe = {
      ...recipeData,
      userName: user.displayName,
      userId: user.uid,
    };

    // Insert the new recipe into MongoDB
    const recipesCollection = db.collection('recipes');
    const result = await recipesCollection.insertOne(newRecipe);
    
    console.log("Recipe inserted successfully with ID:", result.insertedId); // Log successful insertion
    
    // Respond with success
    res.status(201).json({ insertedId: result.insertedId });
  } catch (error) {
    console.error('Error adding recipe:', error); // Log any error that occurs
    res.status(500).json({ error: 'Something went wrong' });
  }
});


app.put('/recipes/:id', async (req, res) => {
  const { id } = req.params;
  const { likeCount } = req.body; // Get the new likeCount from the request body

  try {
    const db = client.db('recipesDB');
    const collection = db.collection('recipes');

    // Convert the string id to an ObjectId
    const objectId = new ObjectId(id);

    // Update the like count for the recipe
    const result = await collection.updateOne(
      { _id: objectId },
      { $set: { likeCount: likeCount } }
    );

    if (result.modifiedCount > 0) {
      res.status(200).json({ message: 'Recipe updated successfully' });
    } else {
      res.status(404).json({ error: 'Recipe not found' });
    }
  } catch (error) {
    console.error('Error updating like count:', error);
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

// GET /recipes/:id - To fetch a specific recipe by ID
app.get('/recipes/:id', async (req, res) => {
  const recipeId = req.params.id;
  
  try {
    const db = client.db('recipesDB');
    const collection = db.collection('recipes');
    
    // Convert the string id to an ObjectId
    const objectId = new ObjectId(recipeId);
    
    // Fetch the recipe by its ObjectId
    const recipe = await collection.findOne({ _id: objectId });
    
    if (!recipe) {
      return res.status(404).json({ error: 'Recipe not found' });
    }
    
    // Send the recipe as a JSON response
    res.status(200).json(recipe);
  } catch (error) {
    console.error('Error fetching recipe by ID:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Start the server
app.listen(port, () => {
  console.log(`Recipe server is running on port ${port}`);
});
