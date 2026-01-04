import Product from "../models/productModel.js";
import cloudinary from "../config/cloudinary.config.js";
import streamifier from "streamifier";

export const addProduct = async (req, res) => {
  try {
    const { name, description, price, category, quantity } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "Product image is required" });
    }

    const uploadFromBuffer = () => {
      return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "products" },
          (error, result) => {
            if (result) resolve(result);
            else reject(error);
          }
        );

        streamifier.createReadStream(req.file.buffer).pipe(stream);
      });
    };

    const imageResult = await uploadFromBuffer();

    const product = await Product.create({
      name,
      description,
      price,
      category,
      quantity,
      image: imageResult.secure_url,
    });

    res.status(201).json({
      message: "Product added successfully",
      product,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to add product" });
  }
};

export const getAllProducts = async (req, res) => {
  try {
    const { category, minPrice, maxPrice, search } = req.query;

    const query = {};

    if (category) {
      query.category = category;
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    if (search) {
      query.name = { $regex: search, $options: "i" };
    }

    const products = await Product.find(query).sort({ createdAt: -1 });

    res.status(200).json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch products" });
  }
};

export const checkout = async (req, res) => {
  try {
    const { items } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }
    for (const item of items) {
      const product = await Product.findById(item._id);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      if (product.quantity < item.quantity) {
        return res.status(400).json({
          message: `Not enough stock for ${product.name}`,
        });
      }
      await Product.updateOne(
        { _id: item._id },
        { $inc: { quantity: -item.quantity } }
      );
    }

    res.status(200).json({ message: "Checkout successful" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to checkout" });
  }
};
