import express, { Express } from "express";
import { calculatePortfolioPerformance, findLargestHolding, calculateAssetAllocationPercentages, Asset,} from "../src/portfolio/portfolioPerformance";

const app: Express = express();

app.use(express.json());

interface HealthCheckResponse {
    status: string;
    uptime: number;
    timestamp: string;
    version: string;
}

app.get("/", (req, res) => {
    res.send("Hello World");
});

/**
 * Health check endpoint that returns server status information
 * @returns JSON response with server health metrics
 */
app.get("/api/v1/health", (req, res) => {
    const healthData: HealthCheckResponse = {
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0",
    };

    res.json(healthData);
});

app.get("/api/v1/portfolio/performance", (req, res) => {
  const initialInvestment = parseFloat(req.query.initialInvestment as string);
  const currentValue = parseFloat(req.query.currentValue as string);

  if (isNaN(initialInvestment) || isNaN(currentValue)) {
    return res.status(400).json({ error: "Invalid input values" });
  }

  const performance = calculatePortfolioPerformance(initialInvestment, currentValue);

  res.json(performance);
});

app.post("/api/v1/portfolio/largest-holding", (req, res) => {
  const assets: Asset[] = req.body.assets;

  if (!assets || !Array.isArray(assets)) {
    return res.status(400).json({ error: "Assets must be provided in request body" });
  }

  const largestHolding = findLargestHolding(assets);
  
  res.json(largestHolding);
});

app.post("/api/v1/portfolio/allocation", (req, res) => {
  const assets: Asset[] = req.body.assets;
  if (!assets) return res.status(400).json({ error: "Please provide assets in the request body" });

  res.json(calculateAssetAllocationPercentages(assets));
});

export default app;