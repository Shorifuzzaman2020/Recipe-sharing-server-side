


// const express = require('express');
// const cors = require('cors');
// require('dotenv').config();
// const { MongoClient, ObjectId, ServerApiVersion } = require('mongodb');
// const app = express();
// const port = process.env.PORT || 3000;

// app.use(cors());
// app.use(express.json());

// const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.dzmpelq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// const client = new MongoClient(uri, {
//   serverApi: {
//     version: ServerApiVersion.v1,
//     strict: true,
//     deprecationErrors: true,
//   }
// });


// run().catch(console.dir);

// // POST /users - Save user data
// app.post('/users', async (req, res) => {
//   try {
//     const userData = req.body;
//     const db = client.db('recipesDB');
//     const collection = db.collection('users');

//     const existingUser = await collection.findOne({ uid: userData.uid });

//     if (existingUser) {
//       return res.status(400).json({ error: 'User already exists.' });
//     }

//     const result = await collection.insertOne(userData);
//     res.status(201).json({ insertedId: result.insertedId });
//   } catch (error) {
//     console.error('Error saving user data:', error);
//     res.status(500).json({ error: 'Something went wrong' });
//   }
// });

// // POST /recipes - Add new recipe (FIXED)
// app.post('/recipes', async (req, res) => {
//   try {
//     const { userId, ...recipeData } = req.body; // Changed from userId to uid

//     const db = client.db('recipesDB');
//     const usersCollection = db.collection('users');
    
//     const user = await usersCollection.findOne({ uid : userId }); // Lookup by uid

//     if (!user) {
//       return res.status(400).json({ error: 'User not found' });
//     }

//     const newRecipe = {
//       ...recipeData,
//       userName: user.displayName,
//       userId: user.uid, // Consistent naming
//       createdAt: new Date().toISOString()
//     };

//     const recipesCollection = db.collection('recipes');
//     const result = await recipesCollection.insertOne(newRecipe);

//     res.status(201).json({ insertedId: result.insertedId });
//   } catch (error) {
//     console.error('Error adding recipe:', error);
//     res.status(500).json({ error: 'Something went wrong' });
//   }
// });

// // PUT /recipes/:id - Update like count
// app.put('/recipes/:id', async (req, res) => {
//   const { id } = req.params;
//   const { likeCount } = req.body;

//   try {
//     const db = client.db('recipesDB');
//     const collection = db.collection('recipes');
//     const objectId = new ObjectId(id);

//     const result = await collection.updateOne(
//       { _id: objectId },
//       { $set: { likeCount: likeCount } }
//     );

//     if (result.modifiedCount > 0) {
//       res.status(200).json({ message: 'Recipe updated successfully' });
//     } else {
//       res.status(404).json({ error: 'Recipe not found' });
//     }
//   } catch (error) {
//     console.error('Error updating like count:', error);
//     res.status(500).json({ error: 'Something went wrong' });
//   }
// });

// // GET /recipes - Fetch top 6 recipes
// app.get('/recipes', async (req, res) => {
//   try {
//     const db = client.db('recipesDB');
//     const collection = db.collection('recipes');

//     const topRecipes = await collection
//       .find()
//       .sort({ likeCount: -1 })
//       .limit(6)
//       .toArray();

//     res.status(200).json(topRecipes);
//   } catch (error) {
//     console.error('Error fetching recipes:', error);
//     res.status(500).json({ error: 'Something went wrong' });
//   }
// });

// // GET /recipes/all - Fetch all recipes
// app.get('/recipes/all', async (req, res) => {
//   try {
//     const db = client.db('recipesDB');
//     const collection = db.collection('recipes');
//     const allRecipes = await collection.find().toArray();
//     res.status(200).json(allRecipes);
//   } catch (error) {
//     console.error('Error fetching all recipes:', error);
//     res.status(500).json({ error: 'Something went wrong' });
//   }
// });

// // Add DELETE endpoint for recipes
// app.delete('/recipes/:id', async (req, res) => {
//     const { id } = req.params;
//     const { userId } = req.body; // Get userId from request body
    
//     try {
//         const db = client.db('recipesDB');
//         const collection = db.collection('recipes');
//         const objectId = new ObjectId(id);

//         // First verify the user owns the recipe
//         const recipe = await collection.findOne({ _id: objectId });
        
//         if (!recipe) {
//             return res.status(404).json({ error: 'Recipe not found' });
//         }
        
//         if (recipe.userId !== userId) {
//             return res.status(403).json({ error: 'Unauthorized to delete this recipe' });
//         }

//         // Delete the recipe
//         const result = await collection.deleteOne({ _id: objectId });
        
//         if (result.deletedCount > 0) {
//             res.status(200).json({ message: 'Recipe deleted successfully' });
//         } else {
//             res.status(404).json({ error: 'Recipe not found' });
//         }
//     } catch (error) {
//         console.error('Error deleting recipe:', error);
//         res.status(500).json({ error: 'Something went wrong' });
//     }
// });

// // Add PUT endpoint for updating recipes
// app.put('/recipes/update/:id', async (req, res) => {
//     const { id } = req.params;
//     const updateData = req.body;
    
//     try {
//         const db = client.db('recipesDB');
//         const collection = db.collection('recipes');
//         const objectId = new ObjectId(id);

//         // First verify the user owns the recipe
//         const recipe = await collection.findOne({ _id: objectId });
        
//         if (!recipe) {
//             return res.status(404).json({ error: 'Recipe not found' });
//         }
        
//         if (recipe.userId !== updateData.userId) {
//             return res.status(403).json({ error: 'Unauthorized to update this recipe' });
//         }

//         // Remove userId from update data to prevent changing ownership
//         delete updateData.userId;
        
//         // Update the recipe
//         const result = await collection.updateOne(
//             { _id: objectId },
//             { $set: updateData }
//         );

//         if (result.modifiedCount > 0) {
//             res.status(200).json({ message: 'Recipe updated successfully' });
//         } else {
//             res.status(404).json({ error: 'Recipe not found or no changes made' });
//         }
//     } catch (error) {
//         console.error('Error updating recipe:', error);
//         res.status(500).json({ error: 'Something went wrong' });
//     }
// });
// // GET /recipes/:id - Fetch specific recipe
// app.get('/recipes/:id', async (req, res) => {
//   const recipeId = req.params.id;
  
//   try {
//     const db = client.db('recipesDB');
//     const collection = db.collection('recipes');
//     const objectId = new ObjectId(recipeId);
    
//     const recipe = await collection.findOne({ _id: objectId });
    
//     if (!recipe) {
//       return res.status(404).json({ error: 'Recipe not found' });
//     }
    
//     res.status(200).json(recipe);
//   } catch (error) {
//     console.error('Error fetching recipe by ID:', error);
//     res.status(500).json({ error: 'Server error' });
//   }
// });



const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { MongoClient, ObjectId, ServerApiVersion } = require('mongodb');
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.dzmpelq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

// Step 1: Commented out the MongoDB connection commands
// await client.connect();
// await client.db("admin").command({ ping: 1 });
// await client.close();

run().catch(console.dir);

// POST /users - Save user data
app.post('/users', async (req, res) => {
  try {
    const userData = req.body;
    const db = client.db('recipesDB');
    const collection = db.collection('users');

    const existingUser = await collection.findOne({ uid: userData.uid });

    if (existingUser) {
      return res.status(400).json({ error: 'User already exists.' });
    }

    const result = await collection.insertOne(userData);
    res.status(201).json({ insertedId: result.insertedId });
  } catch (error) {
    console.error('Error saving user data:', error);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

// POST /recipes - Add new recipe (FIXED)
app.post('/recipes', async (req, res) => {
  try {
    const { userId, ...recipeData } = req.body;

    const db = client.db('recipesDB');
    const usersCollection = db.collection('users');
    
    const user = await usersCollection.findOne({ uid : userId });

    if (!user) {
      return res.status(400).json({ error: 'User not found' });
    }

    const newRecipe = {
      ...recipeData,
      userName: user.displayName,
      userId: user.uid,
      createdAt: new Date().toISOString()
    };

    const recipesCollection = db.collection('recipes');
    const result = await recipesCollection.insertOne(newRecipe);

    res.status(201).json({ insertedId: result.insertedId });
  } catch (error) {
    console.error('Error adding recipe:', error);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

// PUT /recipes/:id - Update like count
app.put('/recipes/:id', async (req, res) => {
  const { id } = req.params;
  const { likeCount } = req.body;

  try {
    const db = client.db('recipesDB');
    const collection = db.collection('recipes');
    const objectId = new ObjectId(id);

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

// GET /recipes - Fetch top 6 recipes
app.get('/recipes', async (req, res) => {
  try {
    const db = client.db('recipesDB');
    const collection = db.collection('recipes');

    const topRecipes = await collection
      .find()
      .sort({ likeCount: -1 })
      .limit(6)
      .toArray();

    res.status(200).json(topRecipes);
  } catch (error) {
    console.error('Error fetching recipes:', error);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

// GET /recipes/all - Fetch all recipes
app.get('/recipes/all', async (req, res) => {
  try {
    const db = client.db('recipesDB');
    const collection = db.collection('recipes');
    const allRecipes = await collection.find().toArray();
    res.status(200).json(allRecipes);
  } catch (error) {
    console.error('Error fetching all recipes:', error);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

// Add DELETE endpoint for recipes
app.delete('/recipes/:id', async (req, res) => {
    const { id } = req.params;
    const { userId } = req.body; // Get userId from request body
    
    try {
        const db = client.db('recipesDB');
        const collection = db.collection('recipes');
        const objectId = new ObjectId(id);

        // First verify the user owns the recipe
        const recipe = await collection.findOne({ _id: objectId });
        
        if (!recipe) {
            return res.status(404).json({ error: 'Recipe not found' });
        }
        
        if (recipe.userId !== userId) {
            return res.status(403).json({ error: 'Unauthorized to delete this recipe' });
        }

        // Delete the recipe
        const result = await collection.deleteOne({ _id: objectId });
        
        if (result.deletedCount > 0) {
            res.status(200).json({ message: 'Recipe deleted successfully' });
        } else {
            res.status(404).json({ error: 'Recipe not found' });
        }
    } catch (error) {
        console.error('Error deleting recipe:', error);
        res.status(500).json({ error: 'Something went wrong' });
    }
});

// Add PUT endpoint for updating recipes
app.put('/recipes/update/:id', async (req, res) => {
    const { id } = req.params;
    const updateData = req.body;
    
    try {
        const db = client.db('recipesDB');
        const collection = db.collection('recipes');
        const objectId = new ObjectId(id);

        // First verify the user owns the recipe
        const recipe = await collection.findOne({ _id: objectId });
        
        if (!recipe) {
            return res.status(404).json({ error: 'Recipe not found' });
        }
        
        if (recipe.userId !== updateData.userId) {
            return res.status(403).json({ error: 'Unauthorized to update this recipe' });
        }

        // Remove userId from update data to prevent changing ownership
        delete updateData.userId;
        
        // Update the recipe
        const result = await collection.updateOne(
            { _id: objectId },
            { $set: updateData }
        );

        if (result.modifiedCount > 0) {
            res.status(200).json({ message: 'Recipe updated successfully' });
        } else {
            res.status(404).json({ error: 'Recipe not found or no changes made' });
        }
    } catch (error) {
        console.error('Error updating recipe:', error);
        res.status(500).json({ error: 'Something went wrong' });
    }
});

// GET /recipes/:id - Fetch specific recipe
app.get('/recipes/:id', async (req, res) => {
  const recipeId = req.params.id;
  
  try {
    const db = client.db('recipesDB');
    const collection = db.collection('recipes');
    const objectId = new ObjectId(recipeId);
    
    const recipe = await collection.findOne({ _id: objectId });
    
    if (!recipe) {
      return res.status(404).json({ error: 'Recipe not found' });
    }
    
    res.status(200).json(recipe);
  } catch (error) {
    console.error('Error fetching recipe by ID:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
