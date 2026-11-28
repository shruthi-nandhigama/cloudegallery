const Image = require("../models/imageModel");
const {
  uploadToS3,
  getPresignedUrl,
} = require("../services/s3Service");
const crypto = require("crypto");
const { deleteFromS3 } = require("../services/s3Service");

// CREATE IMAGE
const createImage = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title) {
      return res.status(400).json({
        success: false,
        message: "Title is required",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Image file is required",
      });
    }

    // Create unique S3 key
    const fileExtension = req.file.originalname
      .split(".")
      .pop();

    const fileName = `${crypto.randomUUID()}.${fileExtension}`;

    const s3Key = `users/${req.user.userId}/images/${fileName}`;

    // Upload image to S3
    await uploadToS3(req.file, s3Key);

    // Create image URL
    const imageUrl = `https://${process.env.AWS_S3_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${s3Key}`;

    // Save image information in MongoDB
    const image = await Image.create({
      title,
      description,
      imageUrl,
      s3Key,
      userId: req.user.userId,
    });

    res.status(201).json({
      success: true,
      data: image,
    });
  } catch (error) {
    console.error("Create image error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ============================
// GET ALL USER IMAGES
// ============================

const getImages = async (req, res) => {
  try {
    const images = await Image.find({
      userId: req.user.userId,
    }).sort({
      createdAt: -1,
    });

    const imagesWithUrls = await Promise.all(
      images.map(async (image) => {
        const imageObject = image.toObject();

        const imageUrl = await getPresignedUrl(
          image.s3Key
        );

        return {
          ...imageObject,
          imageUrl,
        };
      })
    );

    res.status(200).json({
      success: true,
      count: imagesWithUrls.length,
      data: imagesWithUrls,
    });
  } catch (error) {
    console.error("Get images error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ============================
// GET ONE USER IMAGE
// ============================

const getImage = async (req, res) => {
  try {
    const image = await Image.findOne({
      _id: req.params.id,
      userId: req.user.userId,
    });

    if (!image) {
      return res.status(404).json({
        success: false,
        message: "Image not found",
      });
    }

    res.status(200).json({
      success: true,
      data: image,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ============================
// UPDATE USER IMAGE
// ============================

const updateImage = async (req, res) => {
  try {
    const image = await Image.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.userId,
      },
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!image) {
      return res.status(404).json({
        success: false,
        message: "Image not found",
      });
    }

    res.status(200).json({
      success: true,
      data: image,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ============================
// DELETE USER IMAGE
// ============================

const deleteImage = async (req, res) => {
  try {
    const image = await Image.findOne({
      _id: req.params.id,
      userId: req.user.userId,
    });

    if (!image) {
      return res.status(404).json({
        success: false,
        message: "Image not found",
      });
    }

    // Delete image from S3
    await deleteFromS3(image.s3Key);

    // Delete image record from MongoDB
    await Image.deleteOne({
      _id: image._id,
    });

    res.status(200).json({
      success: true,
      message: "Image deleted successfully",
    });
  } catch (error) {
    console.error("Delete image error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


module.exports = {
  createImage,
  getImages,
  getImage,
  updateImage,
  deleteImage,
};