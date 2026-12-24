import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Vansh Kalawatia Portfolio API',
      version: '1.0.0',
      description: "API documentation for Vansh Kalawatia's Backend Developer Portfolio",
      contact: {
        name: 'Vansh Kalawatia',
        email: 'vanshkalawatia2@gmail.com',
        url: 'https://github.com/vanshkalawatia'
      },
      license: {
        name: 'MIT',
        url: 'https://opensource.org/licenses/MIT'
      }
    },
    servers: [
      {
        url: 'http://localhost:5000',
        description: 'Development server'
      },
      {
        url: 'https://vansh-portfolio-alpha-ten.vercel.app',
        description: 'Production site (Vercel)'
      }
    ],
    components: {
      schemas: {
        PersonalInfo: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            name: { type: 'string', example: 'Vansh Kalawatia' },
            role: { type: 'string', example: 'Aspiring Backend Developer & CS Student' },
            bio: { type: 'string', example: 'CS student documenting the journey of mastering backend engineering.' },
            email: { type: 'string', example: 'vanshkalawatia2@gmail.com' },
            phone: { type: 'string', example: '' },
            github: { type: 'string', example: 'https://github.com/vanshkalawatia' },
            linkedin: { type: 'string', example: 'https://linkedin.com/in/vanshkalawatia' },
            location: { type: 'string', example: 'Jaipur, Rajasthan, India (UTC+5:30)' },
            avatarUrl: { type: 'string', example: 'images/avatar-retro.jpg' },
            resumeUrl: { type: 'string', example: '' }
          }
        },
        Experience: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            title: { type: 'string', example: 'Backend Developer & Student Engineer' },
            company: { type: 'string', example: 'Open Source & Personal Projects' },
            period: { type: 'string', example: '2024 – Present' },
            description: {
              type: 'array',
              items: { type: 'string' },
              example: ['Building CLI tools and backend APIs in Python.']
            }
          }
        },
        Project: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            title: { type: 'string', example: 'Phase 1: First Real Tools' },
            description: { type: 'string', example: 'Python CLI tools with JSON, file I/O, and sockets.' },
            techStack: {
              type: 'array',
              items: { type: 'string' },
              example: ['Python', 'CLI', 'JSON']
            },
            link: { type: 'string', example: 'https://github.com/vanshkalawatia/Phase-1-First-Real-Tools' }
          }
        },
        Skill: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            category: { type: 'string', example: 'Core Languages' },
            items: {
              type: 'array',
              items: { type: 'string' },
              example: ['Python 3', 'Java (NPTEL Certified)']
            }
          }
        },
        Blog: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            title: { type: 'string', example: 'Object Pooling in Java' },
            description: { type: 'string', example: 'Database connection pool implementation in Java.' },
            thumbnail: { type: 'string', example: '' },
            externalLink: { type: 'string', example: 'https://www.linkedin.com/pulse/...' },
            platform: { type: 'string', example: 'Blog' },
            date: { type: 'string', example: '2026-08-09' },
            tags: {
              type: 'array',
              items: { type: 'string' },
              example: ['Java', 'Backend']
            }
          }
        }
      }
    }
  },
  apis: ['./server/routes.ts'],
};

const specs = swaggerJsdoc(options);

export { specs, swaggerUi };