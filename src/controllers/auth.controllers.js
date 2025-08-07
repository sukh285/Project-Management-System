import { body } from "express-validator";
import { asyncHandler } from "../utils/async-handler";

//asynchandler reduces chances of error and makes debug easier
const registerUser = asyncHandler(async (req, res) => {
  //get user data
  const { email, username, password, role } = req.body;
  //seperate file for validation using express-validator
  registrationValidation(body);
});


const loginUser = asyncHandler(async (req, res) => {
    const {email, username, password, role} = req.body;
})

const logoutUser = asyncHandler(async (req, res) => {
    const {email, username, password, role} = req.body;
})

const verifyEmail = asyncHandler(async (req, res) => {
    const {email, username, password, role} = req.body;
})

const resendVerificationEmail = asyncHandler(async (req, res) => {
    const {email, username, password, role} = req.body;
})

const refreshAccessToken = asyncHandler(async (req, res) => {
    const {email, username, password, role} = req.body;
})

const forgotPasswordRequest = asyncHandler(async (req, res) => {
    const {email, username, password, role} = req.body;
})

const changeCurrentPassword = asyncHandler(async (req, res) => {
    const {email, username, password, role} = req.body;
})

const getCurrentUser = asyncHandler(async (req, res) => {
    const {email, username, password, role} = req.body;
})


export { registerUser };
