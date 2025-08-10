import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertMatchSchema, insertMessageSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Get all users with optional filters
  app.get("/api/users", async (req, res) => {
    try {
      const { gender, minAge, maxAge, location, profession, interests } = req.query;
      
      const filters: any = {};
      if (gender) filters.gender = gender as string;
      if (minAge && maxAge) filters.ageRange = [parseInt(minAge as string), parseInt(maxAge as string)];
      if (location) filters.location = location as string;
      if (profession) filters.profession = profession as string;
      if (interests) {
        filters.interests = typeof interests === 'string' ? [interests] : interests as string[];
      }

      const users = await storage.getUsersByFilters(filters);
      
      // Remove sensitive information
      const sanitizedUsers = users.map(user => {
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
      });
      
      res.json(sanitizedUsers);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch users" });
    }
  });

  // Get user by ID
  app.get("/api/users/:id", async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Create new user
  app.post("/api/users", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(userData.email);
      if (existingUser) {
        return res.status(400).json({ message: "User with this email already exists" });
      }
      
      const user = await storage.createUser(userData);
      const { password, ...userWithoutPassword } = user;
      
      res.status(201).json(userWithoutPassword);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid user data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create user" });
    }
  });

  // Update user profile
  app.put("/api/users/:id", async (req, res) => {
    try {
      const updates = req.body;
      const user = await storage.updateUser(req.params.id, updates);
      
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      res.status(500).json({ message: "Failed to update user" });
    }
  });

  // Get matches for a user
  app.get("/api/users/:id/matches", async (req, res) => {
    try {
      const matches = await storage.getMatchesForUser(req.params.id);
      res.json(matches);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch matches" });
    }
  });

  // Create a match/like
  app.post("/api/matches", async (req, res) => {
    try {
      const matchData = insertMatchSchema.parse(req.body);
      
      // Calculate compatibility score (simplified algorithm)
      const user1 = await storage.getUser(matchData.userId);
      const user2 = await storage.getUser(matchData.matchedUserId);
      
      let compatibilityScore = 50; // Base score
      
      if (user1 && user2) {
        // Age compatibility
        const ageDiff = Math.abs((user1.age || 0) - (user2.age || 0));
        if (ageDiff <= 5) compatibilityScore += 20;
        else if (ageDiff <= 10) compatibilityScore += 10;
        
        // Location compatibility
        if (user1.location === user2.location) compatibilityScore += 15;
        
        // Interest compatibility
        const commonInterests = user1.interests?.filter(interest => 
          user2.interests?.includes(interest)
        ) || [];
        compatibilityScore += commonInterests.length * 5;
        
        // Cap at 100
        compatibilityScore = Math.min(compatibilityScore, 100);
      }
      
      const match = await storage.createMatch({
        ...matchData,
        compatibilityScore
      });
      
      res.status(201).json(match);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid match data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create match" });
    }
  });

  // Update match status
  app.put("/api/matches/:id", async (req, res) => {
    try {
      const updates = req.body;
      const match = await storage.updateMatch(req.params.id, updates);
      
      if (!match) {
        return res.status(404).json({ message: "Match not found" });
      }
      
      res.json(match);
    } catch (error) {
      res.status(500).json({ message: "Failed to update match" });
    }
  });

  // Send message
  app.post("/api/messages", async (req, res) => {
    try {
      const messageData = insertMessageSchema.parse(req.body);
      const message = await storage.createMessage(messageData);
      
      res.status(201).json(message);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid message data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to send message" });
    }
  });

  // Get messages between two users
  app.get("/api/messages/:userId1/:userId2", async (req, res) => {
    try {
      const messages = await storage.getMessagesBetweenUsers(
        req.params.userId1,
        req.params.userId2
      );
      
      res.json(messages);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch messages" });
    }
  });

  // Mark message as read
  app.put("/api/messages/:id/read", async (req, res) => {
    try {
      const message = await storage.markMessageAsRead(req.params.id);
      
      if (!message) {
        return res.status(404).json({ message: "Message not found" });
      }
      
      res.json(message);
    } catch (error) {
      res.status(500).json({ message: "Failed to mark message as read" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
