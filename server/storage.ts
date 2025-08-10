import { type User, type InsertUser, type Match, type InsertMatch, type Message, type InsertMessage } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;
  getAllUsers(): Promise<User[]>;
  getUsersByFilters(filters: {
    gender?: string;
    ageRange?: [number, number];
    location?: string;
    profession?: string;
    interests?: string[];
  }): Promise<User[]>;

  // Match operations
  createMatch(match: InsertMatch): Promise<Match>;
  getMatchesForUser(userId: string): Promise<Match[]>;
  updateMatch(id: string, updates: Partial<Match>): Promise<Match | undefined>;

  // Message operations
  createMessage(message: InsertMessage): Promise<Message>;
  getMessagesBetweenUsers(userId1: string, userId2: string): Promise<Message[]>;
  markMessageAsRead(id: string): Promise<Message | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private matches: Map<string, Match>;
  private messages: Map<string, Message>;

  constructor() {
    this.users = new Map();
    this.matches = new Map();
    this.messages = new Map();
    this.seedData();
  }

  private seedData() {
    // Create sample users for demonstration
    const sampleUsers: InsertUser[] = [
      {
        fullName: "Priya Sharma",
        email: "priya@example.com",
        phone: "+91 9876543210",
        password: "password123",
        gender: "Female",
        age: 28,
        location: "Mumbai",
        profession: "Software Engineer",
        education: "B.Tech Computer Science",
        bio: "Passionate about technology and traveling. Love exploring new places and trying different cuisines.",
        interests: ["Yoga", "Travel", "Technology", "Reading"],
        profileImage: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400",
        images: ["https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400"],
        isVerified: true,
        isPremium: false,
      },
      {
        fullName: "Arjun Patel",
        email: "arjun@example.com",
        phone: "+91 9876543211",
        password: "password123",
        gender: "Male",
        age: 32,
        location: "Delhi",
        profession: "Doctor",
        education: "MBBS, MD",
        bio: "Dedicated healthcare professional who believes in work-life balance. Enjoy music and reading in free time.",
        interests: ["Music", "Reading", "Healthcare", "Fitness"],
        profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
        images: ["https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400"],
        isVerified: true,
        isPremium: true,
      },
      {
        fullName: "Kavya Reddy",
        email: "kavya@example.com",
        phone: "+91 9876543212",
        password: "password123",
        gender: "Female",
        age: 26,
        location: "Bangalore",
        profession: "Teacher",
        education: "M.Ed",
        bio: "Creative and passionate educator who loves art and dance. Looking for someone who appreciates culture and arts.",
        interests: ["Art", "Dance", "Teaching", "Culture"],
        profileImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400",
        images: ["https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400"],
        isVerified: true,
        isPremium: false,
      },
      {
        fullName: "Rahul Kumar",
        email: "rahul@example.com",
        phone: "+91 9876543213",
        password: "password123",
        gender: "Male",
        age: 30,
        location: "Pune",
        profession: "Business Analyst",
        education: "MBA Finance",
        bio: "Analytical mind with a passion for sports and cooking. Believe in maintaining an active lifestyle.",
        interests: ["Sports", "Cooking", "Finance", "Travel"],
        profileImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
        images: ["https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400"],
        isVerified: true,
        isPremium: false,
      },
    ];

    sampleUsers.forEach(userData => {
      const id = randomUUID();
      const user: User = { 
        ...userData, 
        id, 
        createdAt: new Date(),
      };
      this.users.set(id, user);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id, 
      isVerified: false,
      isPremium: false,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async getAllUsers(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  async getUsersByFilters(filters: {
    gender?: string;
    ageRange?: [number, number];
    location?: string;
    profession?: string;
    interests?: string[];
  }): Promise<User[]> {
    let users = Array.from(this.users.values());

    if (filters.gender) {
      users = users.filter(user => user.gender === filters.gender);
    }

    if (filters.ageRange) {
      users = users.filter(user => 
        user.age && user.age >= filters.ageRange![0] && user.age <= filters.ageRange![1]
      );
    }

    if (filters.location) {
      users = users.filter(user => 
        user.location?.toLowerCase().includes(filters.location!.toLowerCase())
      );
    }

    if (filters.profession) {
      users = users.filter(user => 
        user.profession?.toLowerCase().includes(filters.profession!.toLowerCase())
      );
    }

    if (filters.interests && filters.interests.length > 0) {
      users = users.filter(user => 
        user.interests?.some(interest => 
          filters.interests!.some(filterInterest => 
            interest.toLowerCase().includes(filterInterest.toLowerCase())
          )
        )
      );
    }

    return users;
  }

  async createMatch(insertMatch: InsertMatch): Promise<Match> {
    const id = randomUUID();
    const match: Match = { 
      ...insertMatch, 
      id, 
      createdAt: new Date(),
    };
    this.matches.set(id, match);
    return match;
  }

  async getMatchesForUser(userId: string): Promise<Match[]> {
    return Array.from(this.matches.values()).filter(
      match => match.userId === userId || match.matchedUserId === userId
    );
  }

  async updateMatch(id: string, updates: Partial<Match>): Promise<Match | undefined> {
    const match = this.matches.get(id);
    if (!match) return undefined;
    
    const updatedMatch = { ...match, ...updates };
    this.matches.set(id, updatedMatch);
    return updatedMatch;
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const id = randomUUID();
    const message: Message = { 
      ...insertMessage, 
      id, 
      isRead: false,
      createdAt: new Date(),
    };
    this.messages.set(id, message);
    return message;
  }

  async getMessagesBetweenUsers(userId1: string, userId2: string): Promise<Message[]> {
    return Array.from(this.messages.values()).filter(
      message => 
        (message.senderId === userId1 && message.receiverId === userId2) ||
        (message.senderId === userId2 && message.receiverId === userId1)
    ).sort((a, b) => a.createdAt!.getTime() - b.createdAt!.getTime());
  }

  async markMessageAsRead(id: string): Promise<Message | undefined> {
    const message = this.messages.get(id);
    if (!message) return undefined;
    
    const updatedMessage = { ...message, isRead: true };
    this.messages.set(id, updatedMessage);
    return updatedMessage;
  }
}

export const storage = new MemStorage();
