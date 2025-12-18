import { Router } from "express";
import { database } from "../database";
import { user } from "../database/schema";

const userRoutes = Router();

userRoutes.get("/", async (_, res) => {
  const data = await database.select().from(user).all();
  res.json(data);
});

userRoutes.post("/", async (req, res) => {
  const { name, email, age } = req.body;
  const data = await database.insert(user).values({ name, email, age }).returning().get();
  res.status(201).json(data);
});

export default userRoutes;
