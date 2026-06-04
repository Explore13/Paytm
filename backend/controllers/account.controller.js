import mongoose from "mongoose";
import { Account } from "../models/transaction.model.js";
import { asyncHandler } from "../utils/asyncHandler.util.js";

const balanceCheck = asyncHandler(async (req, res) => {
  const account = await Account.findOne({
    userId: req.userId,
  });
  if (!account) {
    return res.status(400).json({
      message: "Account not found",
    });
  }
  return res.status(200).json({
    balance: account.balance,
    message: "Balance found successfully",
  });
});

const transfer = asyncHandler(async (req, res) => {
  // starting a session in db
  const session = await mongoose.startSession();
  console.log("Session Started");
  try {
    session.startTransaction();
    console.log(`Transaction started\n`);

    const { amount, to } = req.body;

    // checkpoint of amount : negative or zero
    if(amount <= 0)
    {
      return res.status(400).json({
        message: "Amount can not be negative or zero"
      })
    }

    const account = await Account.findOne({
      userId: req.userId,
    }).session(session);

    if (!account || account.balance < amount) {
      await session.abortTransaction();
      return res.status(400).json({
        message: "Insufficient balance",
      });
    }

    const toAccount = await Account.findOne({
      userId: to,
    }).session(session);

    if (!toAccount) {
      await session.abortTransaction();
      return res.status(400).json({
        message: "Invalid Account",
      });
    }

    // perform the transaction
    await Account.updateOne(
      {
        userId: req.userId,
      },
      {
        $inc: {
          balance: -amount,
        },
      }
    ).session(session);

    await Account.updateOne(
      {
        userId: to,
      },
      {
        $inc: {
          balance: amount,
        },
      }
    ).session(session);

    // commit the transaction

    await session.commitTransaction();

    return res.status(200).json({
      message: "Transaction Successful",
    });
  } catch (error) {
    console.log(error.message);
    return res.status(400).json({
      message: error.message || "Transaction failed",
    });
  } finally {
    session.endSession();
    console.log("Session ended");
    
  }
});

export { balanceCheck, transfer };
