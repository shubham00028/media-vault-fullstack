import express from "express";
import Post from "../models/Post.js";
import { upload } from "../middleware/upload.js";
import { v2 as cloudinary } from "cloudinary";

const router = express.Router();

router.post("/", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "Image file is required" });
    }

    const newPost = new Post({
      title: req.body.title,
      imageUrl: req.file.path,
    });

    await newPost.save();
    res.status(201).json(newPost);
  } catch (error) {
    console.error("Upload Error Message:", error.message);
    console.error("Full Error Details:", error);
    res.status(500).json({ error: "Failed to upload post" });
  }
});

router.get("/", async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.status(200).json(posts);
  } catch (error) {
    console.error("Fetch Error Message:", error.message);
    res.status(500).json({ error: "Failed to fetch" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { title } = req.body;

    if (!title) return res.status(400).json({ error: "Title cannot be empty" });

    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id,
      { title: title },
      { new: true }
    );

    if (!updatedPost) res.status(404).json({ message: "post not found" })

    res.status(200).json(updatedPost)
  } catch (error) {
    console.error("Update Error:", error)
    res.status(500).json({ error: "Failed to update post" })
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: "Post not found" });

    const urlParts = post.imageUrl.split("/");
    const filename = urlParts[urlParts.length - 1];
    const publicId = `media-vault/${filename.split(".")[0]}`;

    await cloudinary.uploader.destroy(publicId);

    await post.deleteOne();

    res
      .status(200)
      .json({ message: "Post and image are deleted successfully!" });
  } catch (error) {
    console.error("delete Error:", error);
    res.status(500).json({ error: "Failed to delete post" });
  }
});

export default router;
