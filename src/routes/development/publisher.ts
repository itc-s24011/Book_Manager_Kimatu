import { Router } from "express";
import prisma from "../../lib/db.js";

const router = Router();


router.get("/list", async (req, res) => {
    const publishers = await prisma.publisher.findMany();

    
    res.json({ publishers });
});


export default router;