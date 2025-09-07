import { calculatePortfolioPerformance } from '../src/portfolio/portfolioPerformance';

describe("Portfolio Functions", () => {

    it("should calculate the portfolio performance correctly for a moderate gain", () => {
      const result = calculatePortfolioPerformance(10000, 11500);
      expect(result.performanceSummary).toBe("The portfolio has gained moderately with a profit of $1500.");
      expect(result.percentageChange).toBe(15);
    });

    it("should calculate the portfolio performance correctly for no change", () => {
      const result = calculatePortfolioPerformance(10000, 10000);
      expect(result.performanceSummary).toBe("The portfolio has no change.");
      expect(result.percentageChange).toBe(0);
    });

    it("should calculate the portfolio performance correctly for a slight loss", () => {
      const result = calculatePortfolioPerformance(10000, 9950);
      expect(result.performanceSummary).toBe("The portfolio has lost moderately with a loss of $50.");
      expect(result.percentageChange).toBe(-0.5);
    });
 });
