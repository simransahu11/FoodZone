const mongoose = require("mongoose");

const mongoURI =
  "mongodb+srv://devjyotiroy05:12344321@cluster0.b1dffy7.mongodb.net/FoodZone";

const mongoDB = async () => {
  try {
    // ✅ Do NOT include any options like useNewUrlParser or useUnifiedTopology
    await mongoose.connect(mongoURI);

    console.log("✅ MongoDB connected successfully");

    const fetchedData = await mongoose.connection.db
      .collection("food_items")
      .find({})
      .toArray();
    global.food_items = fetchedData;
    console.log(`🍽️ Loaded ${global.food_items.length} food items`);

    const fetchedCategory = await mongoose.connection.db
      .collection("food_Category")
      .find({})
      .toArray();
    global.food_category = fetchedCategory;
    console.log(`📦 Loaded ${global.food_category.length} food categories`);
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
    throw err;
  }
};

module.exports = mongoDB;
