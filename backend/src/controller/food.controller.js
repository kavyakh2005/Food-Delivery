const foodModel = require("../models/food.model");
const storageService = require("../services/storage.services");
const { v4: uuid } = require("uuid");

async function createFood(req, res) {
  try {
    console.log("req.foodPartner", req.foodPartner);

    console.log("request.body", req.body);
    console.log("request.files", req.file);

    const fileUploadResult = await storageService.uploadFile(
      req.file.buffer,
      uuid(),
    );
    console.log("fileuploadResult", fileUploadResult);

    const foodItem = await foodModel.create({
      name: req.body.name,
      description: req.body.description,
      video: fileUploadResult.url,
      foodPartner: req.foodPartner._id,
    });

    return res.status(201).json({
      message: "Item Created successfully",
      food: foodItem,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Item can't be created",
    });
  }
}

async function getFoodItems(req,res){
    try {
        const foodItems = await foodModel.find({})

        res.status(200).json({
            message:"Food item fetched successfully",
            foodItems
        })
    
    } catch (error) {
        console.log(erro)
    }
}

module.exports = { createFood ,getFoodItems};
