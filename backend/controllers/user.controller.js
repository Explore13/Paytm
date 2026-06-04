import zod from "zod";
import { User } from "../models/user.model.js";
import jwt from "jsonwebtoken";
import { asyncHandler } from "../utils/asyncHandler.util.js";
import { ApiError } from "../utils/ApiError.util.js";
import bcrypt from "bcrypt";
import { Account } from "../models/transaction.model.js";

// Signup controller

const signupBody = zod.object({
  username: zod.string().email(),
  firstName: zod.string(),
  lastName: zod.string(),
  password: zod.string(),
});

const signupUser = asyncHandler(async (req, res) => {
  const { success } = signupBody.safeParse(req.body);

  if (!success)
    throw new ApiError(411, "Email already taken / Incorrect inputs");

  const existingUser = await User.findOne({
    username: req.body.username,
  });

  if (existingUser)
    throw new ApiError(411, "Email already taken / Incorrect inputs");

  const user = await User.create({
    username: req.body.username,
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    password: req.body.password,
  });

  const userId = user._id;
  console.log(userId);
  

  const createdUser = await User.findById(
    userId
  ).select("-password");
  

  if (!createdUser)
    throw new ApiError(500, "Something went wrong while registering the user");
  
  
  // <------------------- Account Creation ------------>
  const createdAccount = await Account.create({
    userId,
    balance: 1 + Math.random() * 10000,
  });

  if(!createdAccount) throw new ApiError(500, "Wallet creation failed");

  console.log(
    `User ${createdUser._id} with ${createdUser.firstName + createdUser.lastName} is registered successfully`
  );

  const token = jwt.sign(
    {
      userId,
    },
    process.env.JWT_SECRET
  );

  return res.status(200).json({
    message: "User created successfully",
    token: token,
  });
});

// SignIn controller

const loginBody = zod.object({
  username: zod.string().email(),
  password: zod.string(),
});

const signinUser = asyncHandler(async (req, res) => {
  const { success } = loginBody.safeParse(req.body);

  if (!success)
    throw new ApiError(411, "Email already taken / Incorrect inputs");

  const { username, password } = req.body;
  const user = await User.findOne({
    username,
  });

  if (!user) throw new ApiError(404, "User not found");

  if (password !== user.password)
    throw new ApiError(411, "Password mismatched");

  const token = jwt.sign(
    {
      userId: user._id,
    },
    process.env.JWT_SECRET
  );

  return res.status(200).json({
    token: token,
  });
});

// update user
const updateBody = zod.object({
  firstName: zod.string(),
  lastName: zod.string(),
  password: zod.string(),
});

const updateUser = asyncHandler(async (req, res) => {
  const { success } = updateBody.safeParse(req.body);
  if (!success) throw new ApiError(411, "Error while updating information");

  await User.updateOne(req.body, {
    _id: req.userId,
  });

  return res.status(204).json({
    message: "Updated Successfully",
  });
});

// find user based on name and title

const filterUser = asyncHandler(async (req, res) => {
  const filter = req.query.filter || "";

  const users = await User.find({
    $or: [
      {
        firstName: {
          $regex: filter,
        },
      },
      {
        lastName: {
          $regex: filter,
        },
      },
    ],
  });

  return res.status(200).json({
    user: users.map((user) => ({
      username: user.username,
      firstName: user.firstName,
      lastName: user.lastName,
      _id: user._id,
    })),
  });
});
export { signupUser, signinUser, updateUser, filterUser };
