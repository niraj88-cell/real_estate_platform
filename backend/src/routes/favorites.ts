import { Router, Request, Response } from "express";
import { authenticate, AuthRequest } from "../middleware/auth";
import { prisma } from "../lib/db";

const router = Router();

// Get user's favorites
router.get("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const favorites = await prisma.favorite.findMany({
      where: { userId: req.user!.id },
      include: {
        property: true,
      },
      orderBy: { createdAt: "desc" },
    });

    res.json(favorites);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch favorites" });
  }
});

// Add to favorites
router.post("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { propertyId } = req.body;

    if (!propertyId) {
      return res.status(400).json({ error: "Property ID is required" });
    }

    // Check if property exists
    const property = await prisma.property.findUnique({
      where: { id: propertyId },
    });

    if (!property) {
      return res.status(404).json({ error: "Property not found" });
    }

    // Check if already favorited
    const existingFavorite = await prisma.favorite.findUnique({
      where: {
        userId_propertyId: {
          userId: req.user!.id,
          propertyId,
        },
      },
    });

    if (existingFavorite) {
      return res.status(400).json({ error: "Already added to favorites" });
    }

    const favorite = await prisma.favorite.create({
      data: {
        userId: req.user!.id,
        propertyId,
      },
      include: {
        property: true,
      },
    });

    res.status(201).json(favorite);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to add favorite" });
  }
});

// Remove from favorites
router.delete("/:propertyId", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { propertyId } = req.params;

    const favorite = await prisma.favorite.findUnique({
      where: {
        userId_propertyId: {
          userId: req.user!.id,
          propertyId,
        },
      },
    });

    if (!favorite) {
      return res.status(404).json({ error: "Favorite not found" });
    }

    await prisma.favorite.delete({
      where: {
        userId_propertyId: {
          userId: req.user!.id,
          propertyId,
        },
      },
    });

    res.status(204).send();
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to remove favorite" });
  }
});

export default router;
