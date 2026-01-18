"use server";

import User from "../../features/users/Model.ts";
import { connectDB } from "../db.ts";

export async function createUser(user: any) {
  try {
    await connectDB();
    const newUser = await User.create(user);
    return JSON.parse(JSON.stringify(newUser));
  } catch (error) {
    console.log(error);
  }
}