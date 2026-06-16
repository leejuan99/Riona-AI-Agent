import express, { Application, Request, Response } from 'express';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import helmet from 'helmet';
import path from 'path';


import { runInstagram } from './client/Instagram';
import logger, { setupErrorHandlers } from './config/logger';
import { setup_HandleError } from './utils';
import { connectDB } from './config/db';
// import { main as twitterMain } from './client/Twitter';
// import { main as githubMain } from './client/GitHub';


// Set up process-level error handlers
setupErrorHandlers();

// Initialize environment variables
dotenv.config();

const app: Application = express();


// Connect to the database
connectDB();



// Middleware setup
app.use(helmet({
    xssFilter: true,
    noSniff: true,
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'", "'unsafe-inline'", "cdnjs.cloudflare.com", "fonts.googleapis.com"],
            styleSrc: ["'self'", "'unsafe-inline'", "fonts.googleapis.com"],
            fontSrc: ["'self'", "fonts.gstatic.com"],
            connectSrc: ["'self'"],
            imgSrc: ["'self'", "data:"],
        },
    },
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true, limit: '1kb' }));
app.use(cookieParser());

// Serve static files
app.use(express.static(path.join(__dirname, '../public')));

// Smart Webinar landing page
app.get('/webinar', (_req: Request, res: Response) => {
    res.sendFile(path.join(__dirname, '../public/smart-webinar.html'));
});

// Health check
app.get('/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', agent: 'Riona AI Agent', uptime: process.uptime() });
});


const runAgents = async () => {
    logger.info("Starting Instagram agent...");
    await runInstagram();
    logger.info("Instagram agent finished.");

    // logger.info("Starting Twitter agent...");
    // await twitterMain();
    // logger.info("Twitter agent finished.");

    // logger.info("Starting GitHub agent...");
    // await githubMain();
    // .log("GitHub agent finished.");
};



runAgents().catch(error => {
    setup_HandleError(error , "Error running agents:");
})



export default app;
