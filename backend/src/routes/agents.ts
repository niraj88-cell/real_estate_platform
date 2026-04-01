import { Router, Request, Response } from "express";
import { prisma } from "../lib/db";

const router = Router();

// Get all agents
router.get("/", async (req: Request, res: Response) => {
  try {
    const agents = await prisma.agent.findMany({
      include: { properties: true },
      orderBy: { createdAt: "desc" },
    });
    res.json(agents);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch agents" });
  }
});

// Get single agent
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const agent = await prisma.agent.findUnique({
      where: { id: req.params.id },
      include: { properties: true },
    });
    if (!agent) {
      return res.status(404).json({ error: "Agent not found" });
    }
    res.json(agent);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch agent" });
  }
});

// Create agent
router.post("/", async (req: Request, res: Response) => {
  try {
    const { name, email, phone, bio, imageUrl } = req.body;
    
    const agent = await prisma.agent.create({
      data: {
        name,
        email,
        phone,
        bio,
        imageUrl,
      },
      include: { properties: true },
    });
    
    res.status(201).json(agent);
  } catch (error) {
    res.status(500).json({ error: "Failed to create agent" });
  }
});

// Update agent
router.put("/:id", async (req: Request, res: Response) => {
  try {
    const agent = await prisma.agent.update({
      where: { id: req.params.id },
      data: req.body,
      include: { properties: true },
    });
    res.json(agent);
  } catch (error) {
    res.status(500).json({ error: "Failed to update agent" });
  }
});

// Delete agent
router.delete("/:id", async (req: Request, res: Response) => {
  try {
    await prisma.agent.delete({
      where: { id: req.params.id },
    });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: "Failed to delete agent" });
  }
});

export default router;
