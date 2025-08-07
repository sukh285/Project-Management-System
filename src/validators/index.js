import { body } from "express-validator";

const userRegistrationValidator = () => {
  //this method returns an array
  return [
    body("email")
      .trim()
      .notEmpty()
      .withMessage("Email is required")
      .isEmail()
      .withMessage("Email is invalid"),

    body("username")
      .trim()
      .notEmpty()
      .withMessage("Username can not be empty")
      .isLength({ min: 3 })
      .withMessage("")
      .isLength({ max: 15 })
      .withMessage(""),
  ];
};

const userLoginValidator = () => {
  return [
    body("email").isEmail().withMessage("Email is not valid"),
    body("password").notEmpty().withMessage("Password cannot be empty"),
  ];
};

export { userRegistrationValidator, userLoginValidator };

//move on to validation middleware
