import { Router } from "express";
import { registerUser } from "../controllers/auth.controllers";
import { validate } from "../middlewares/validators.middleware";
import { userRegistrationValidator } from "../validators";

const router = Router();

router.post("/register", userRegistrationValidator(), validate, registerUser);
//Factory Pattern is there in userRegistrationValidator hence it is forcefully executed here to return an array

export default router;
