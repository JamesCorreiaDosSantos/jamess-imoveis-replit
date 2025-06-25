import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const contactData = insertContactSchema.parse(req.body);
      const contact = await storage.createContact(contactData);
      
      // Here you would typically send an email notification
      // For now, we'll just log the contact
      console.log("Nova mensagem de contato:", contact);
      
      res.json({ 
        message: "Mensagem enviada com sucesso! Entraremos em contato em breve.",
        success: true 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          message: "Dados inválidos", 
          errors: error.errors,
          success: false 
        });
      } else {
        res.status(500).json({ 
          message: "Erro interno do servidor",
          success: false 
        });
      }
    }
  });

  // Get contacts endpoint (for admin purposes)
  app.get("/api/contacts", async (req, res) => {
    try {
      const contacts = await storage.getContacts();
      res.json(contacts);
    } catch (error) {
      res.status(500).json({ message: "Erro ao buscar contatos" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
