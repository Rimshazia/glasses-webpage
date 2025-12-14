import express from "express";
import { getGlasses, addGlass } from "../controllers/glassesController.js";

const router = express.Router();

router.get("/", getGlasses);
router.post("/", addGlass);

export default router;
