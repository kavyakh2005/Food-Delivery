const foodPartnerModel = require("../models/foodpartner.model");

const jwt = require("jsonwebtoken");

const userModel = require('../models/user.model')

async function authFoodPartnerMiddleware(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "Please Login First",
    });
  }

  try {
    const decoded = jwt.verify(token, "86a20f42560f7a55f4eb3ca605a43bbf");

    const foodPartner = await foodPartnerModel.findById(decoded.id);

    req.foodPartner = foodPartner;

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid token",
    });
  }
}

async function authUserMiddleware(req,res,next){

    const token = req.cookies.token ;
    if(!token){
        return res.status(401).json({
            message:"Please Login first",
        })
    }

    try{
        const decoded = jwt.verify(token ,"86a20f42560f7a55f4eb3ca605a43bbf")
   
        const user = await userModel.findById(decoded.id)
        req.user = user;

        next();

    }catch(error){
        console.log(error)
    }
}

module.exports = {
  authFoodPartnerMiddleware,
  authUserMiddleware
};
