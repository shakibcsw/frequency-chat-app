import type { Request, Response, RequestHandler } from "express";
import { prisma } from "../lib/prisma.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getUsers: RequestHandler = asyncHandler(async (req: Request, res: Response) => {
  const { search, userId } = req.query;

  // Build where clause
  const whereClause: Record<string, any> = {};

  // Exclude current user from results if userId is provided
  if (userId && typeof userId === "string") {
    whereClause.id = {
      not: userId,
    };
  }

  // Add search filter if provided
  if (search && typeof search === "string" && search.trim()) {
    const searchTerm = search.trim();
    whereClause.OR = [
      {
        name: {
          contains: searchTerm,
          mode: "insensitive",
        },
      },
      {
        email: {
          contains: searchTerm,
          mode: "insensitive",
        },
      },
    ];
  }

  const users = await prisma.user.findMany({
    where: whereClause,
    select: {
      id: true,
      name: true,
      email: true,
      image: true,
      isOnline: true,
      lastOnlineAt: true,
      createdAt: true,
      updatedAt: true,
    },
    orderBy: {
      name: "asc",
    },
    take: 20, // Limit results for performance
  });

  res
    .status(200)
    .json(new ApiResponse(200, { users }, "Users fetched successfully"));
});
