import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import "dotenv/config";
import { findUserEmail, createUser } from "../models/auth.model.js";

export const registerUser = async (name, email, password) => {
  const existingUser = await findUserEmail(email);
  if (existingUser) {
    throw new Error("Email already exist.");
  }

  const passwordHash = bcrypt.hash(password, 10);

  const newUser = await createUser(name, email, passwordHash);
  return newUser;
};

export const loginUser = async (email, password) => {
  const user = await findUserEmail(email);
  if (!user) {
    throw new Error("Invalid email or password.");
  }

  const isMatch = bcrypt.compare(password, user.password_hash);
  if (!isMatch) {
    throw new Error("Invalid email or password.");
  }

  const token = jwt.sign(
    {
      id: user.id,
      role: user.role,
    },
    process.env.JWT_SECRETE,
    { expiresIn: "1h" },
  );

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};
