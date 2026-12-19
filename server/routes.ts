import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { specs, swaggerUi } from "./swagger";
import {
  personalInfo as CONFIG_PERSONAL_INFO,
  experiencesData as CONFIG_EXPERIENCES,
  projectsData as CONFIG_PROJECTS,
  skillsData as CONFIG_SKILLS,
} from "../PORTFOLIO_CONFIG";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Swagger API Documentation
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs, {
    explorer: true,
    customCss: '.swagger-ui .topbar { display: none }',
    customSiteTitle: "Portfolio API Docs"
  }));

  // API Endpoints with Swagger documentation
  /**
   * @openapi
   * /api/experiences:
   *   get:
   *     summary: Get all experiences
   *     description: Returns a list of all professional experiences
   *     tags:
   *       - Experiences
   *     responses:
   *       200:
   *         description: List of experiences
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Experience'
   */
  app.get(api.experiences.list.path, async (_req, res) => {
    const data = await storage.getExperiences();
    res.json(data);
  });

  /**
   * @openapi
   * /api/projects:
   *   get:
   *     summary: Get all projects
   *     description: Returns a list of all projects
   *     tags:
   *       - Projects
   *     responses:
   *       200:
   *         description: List of projects
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Project'
   */
  app.get(api.projects.list.path, async (_req, res) => {
    const data = await storage.getProjects();
    res.json(data);
  });

  /**
   * @openapi
   * /api/skills:
   *   get:
   *     summary: Get all skills
   *     description: Returns a list of all skills by category
   *     tags:
   *       - Skills
   *     responses:
   *       200:
   *         description: List of skills
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Skill'
   */
  app.get(api.skills.list.path, async (_req, res) => {
    const data = await storage.getSkills();
    res.json(data);
  });

  /**
   * @openapi
   * /api/personal-info:
   *   get:
   *     summary: Get personal information
   *     description: Returns personal information and contact details
   *     tags:
   *       - Personal Info
   *     responses:
   *       200:
   *         description: Personal information
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/PersonalInfo'
   */
  app.get(api.personalInfo.get.path, async (_req, res) => {
    const data = await storage.getPersonalInfo();
    res.json(data);
  });

  /**
   * @openapi
   * /api/blogs:
   *   get:
   *     summary: Get all blog posts
   *     description: Returns a list of all blog posts
   *     tags:
   *       - Blog
   *     responses:
   *       200:
   *         description: List of blog posts
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Blog'
   */
  app.get("/api/blogs", async (_req, res) => {
    const data = await storage.getBlogs();
    res.json(data);
  });

  app.get("/api/education", async (_req, res) => {
    const data = await storage.getEducation();
    res.json(data);
  });

  app.get("/api/certifications", async (_req, res) => {
    const data = await storage.getCertifications();
    res.json(data);
  });

  app.get("/api/interests", async (_req, res) => {
    const data = await storage.getInterests();
    res.json(data);
  });

  // Cached GitHub Repos API
  let cachedGitHubRepos: any[] | null = null;
  let lastFetchTime = 0;

  app.get("/api/github/repos", async (_req, res) => {
    const now = Date.now();
    if (cachedGitHubRepos && (now - lastFetchTime < 10 * 60 * 1000)) {
      return res.json(cachedGitHubRepos);
    }

    try {
      const response = await fetch("https://api.github.com/users/vanshkalawatia/repos?sort=pushed&per_page=30", {
        headers: { "User-Agent": "Portfolio-App" },
      });
      if (response.ok) {
        const repos = await response.json();
        if (Array.isArray(repos)) {
          cachedGitHubRepos = repos;
          lastFetchTime = now;
          return res.json(repos);
        }
      }
    } catch (e) {
      console.warn("GitHub API fetch error:", e);
    }

    if (cachedGitHubRepos) {
      return res.json(cachedGitHubRepos);
    }
    res.json([]);
  });

  app.post("/api/contact", async (req, res) => {
    const { name, email, subject, message } = req.body || {};
    if (!name || !email || !message) {
      return res.status(400).json({ error: "Name, email, and message are required." });
    }
    console.log(`[Contact Form] Received message from ${name} (${email}): ${subject || 'No subject'} - ${message}`);
    res.json({ success: true, message: "Thank you for reaching out! I will get back to you soon." });
  });

  // Seed Data function
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  if (!process.env.DATABASE_URL) {
    console.log("⏭️  Skipping database seed (no DATABASE_URL)");
    return;
  }

  const existingInfo = await storage.getPersonalInfo();
  if (!existingInfo) {
    console.log("Seeding database from PORTFOLIO_CONFIG.ts...");

    await storage.createPersonalInfo({
      name: CONFIG_PERSONAL_INFO.name,
      role: CONFIG_PERSONAL_INFO.role,
      bio: CONFIG_PERSONAL_INFO.bio,
      email: CONFIG_PERSONAL_INFO.email,
      phone: CONFIG_PERSONAL_INFO.phone || "",
      github: CONFIG_PERSONAL_INFO.github,
      linkedin: CONFIG_PERSONAL_INFO.linkedin,
      location: CONFIG_PERSONAL_INFO.location,
      avatarUrl: CONFIG_PERSONAL_INFO.avatarUrl,
      resumeUrl: CONFIG_PERSONAL_INFO.resumeUrl,
    });

    for (const { id: _id, ...exp } of CONFIG_EXPERIENCES) {
      await storage.createExperience(exp);
    }

    for (const { id: _id, liveUrl: _liveUrl, ...proj } of CONFIG_PROJECTS) {
      await storage.createProject(proj);
    }

    for (const { id: _id, ...skill } of CONFIG_SKILLS) {
      await storage.createSkill(skill);
    }

    console.log("Database seeded successfully!");
  }
}
