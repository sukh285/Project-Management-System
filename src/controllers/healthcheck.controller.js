import { ApiResponse } from "../utils/api-response.js";

const healthCheck = async (req, res) => {
  try {
    res.status(200).json(
      new ApiResponse(200, { message: "Server Running" }),  //use apiRespone Utils
    );
  } catch (error) {
    console.log(error);
  }
};

export { healthCheck };
