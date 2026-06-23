import express from "express";
import { GetMessage, insert } from "./message.controller.js";

const router = express.Router();
router.post('/',insert)
router.get('/',GetMessage);

export default router;
