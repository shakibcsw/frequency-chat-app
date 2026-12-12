import type { Request, Response, RequestHandler } from "express";
import { prisma } from "../lib/prisma.js";

export const getCallLogs: RequestHandler = async (req, res) => {
  try {
    // @ts-ignore
    const currentUserId = req.user?.id;
    if (!currentUserId) {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }

    const calls = await prisma.call.findMany({
      where: {
        OR: [{ callerId: currentUserId }, { receiverId: currentUserId }],
      },
      include: {
        caller: true,
        receiver: true,
        conversation: {
          select: {
            id: true,
            name: true,
            type: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    res.json(calls);
  } catch (error) {
    console.error("Error fetching call logs:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
