require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Product = require("./models/Product");

const products = [
    {
        name: "Wireless Headphones",
        description: "Bluetooth headphones with clear sound",
        price: 1499,
        category: "Electronics",
        image: "",
        stock: 25
    },
    {
        name: "Smart Watch",
        description: "Digital smartwatch with fitness tracking",
        price: 2499,
        category: "Electronics",
        image: "",
        stock: 20
    },
    {
        name: "Men's T-Shirt",
        description: "Comfortable cotton casual T-shirt",
        price: 499,
        category: "Fashion",
        image: "",
        stock: 50
    },
    {
        name: "Running Shoes",
        description: "Lightweight and comfortable shoes",
        price: 1999,
        category: "Footwear",
        image: "",
        stock: 30
    },
    {
        name: "Laptop Backpack",
        description: "Durable backpack with laptop compartment",
        price: 899,
        category: "Accessories",
        image: "",
        stock: 35
    },
    {
        name: "Wireless Mouse",
        description: "Compact wireless optical mouse",
        price: 599,
        category: "Electronics",
        image: "",
        stock: 40
    }
];

const seedProducts = async () => {
    try {
        await connectDB();

        for (const product of products) {
            await Product.updateOne(
                { name: product.name },
                { $setOnInsert: product },
                { upsert: true, runValidators: true }
            );
        }

        const count = await Product.countDocuments();

        console.log("Sample Products Added Successfully!");
        console.log(`Total Products: ${count}`);

    } catch (error) {
        console.error("Error:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

seedProducts();