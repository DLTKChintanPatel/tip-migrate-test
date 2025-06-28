package com.tip.dto.nls;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * DTO for Natural Language Search history summary information
 * 
 * Contains aggregate information about a user's query history including
 * usage statistics, cost summaries, and trends.
 * 
 * @author Backend Core Services Agent
 * @version 1.0
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NlsHistorySummary {
    
    private Integer totalQueries;
    private Integer cachedQueries;
    private Integer successfulQueries;
    private Integer failedQueries;
    private BigDecimal totalCost;
    private Integer totalTokens;
    private LocalDateTime firstQueryDate;
    private LocalDateTime lastQueryDate;
    private String mostUsedModel;
    private String favoriteModule;
    private Integer queriesThisWeek;
    private Integer queriesThisMonth;
    private BigDecimal costThisWeek;
    private BigDecimal costThisMonth;
    private String errorMessage;
    
    /**
     * Calculate cache hit ratio as a percentage
     * @return cache hit ratio (0-100)
     */
    public Double getCacheHitRatio() {
        if (totalQueries == null || totalQueries == 0) {
            return 0.0;
        }
        if (cachedQueries == null) {
            return 0.0;
        }
        return (cachedQueries.doubleValue() / totalQueries.doubleValue()) * 100.0;
    }
    
    /**
     * Calculate success ratio as a percentage
     * @return success ratio (0-100)
     */
    public Double getSuccessRatio() {
        if (totalQueries == null || totalQueries == 0) {
            return 0.0;
        }
        if (successfulQueries == null) {
            return 0.0;
        }
        return (successfulQueries.doubleValue() / totalQueries.doubleValue()) * 100.0;
    }
    
    /**
     * Get average cost per query
     * @return average cost
     */
    public BigDecimal getAverageCostPerQuery() {
        if (totalQueries == null || totalQueries == 0 || totalCost == null) {
            return BigDecimal.ZERO;
        }
        return totalCost.divide(BigDecimal.valueOf(totalQueries), 4, BigDecimal.ROUND_HALF_UP);
    }
    
    /**
     * Get average tokens per query
     * @return average tokens
     */
    public Double getAverageTokensPerQuery() {
        if (totalQueries == null || totalQueries == 0 || totalTokens == null) {
            return 0.0;
        }
        return totalTokens.doubleValue() / totalQueries.doubleValue();
    }
    
    /**
     * Get display-friendly cache hit ratio
     * @return formatted cache hit ratio
     */
    public String getDisplayCacheHitRatio() {
        return String.format("%.1f%%", getCacheHitRatio());
    }
    
    /**
     * Get display-friendly success ratio
     * @return formatted success ratio
     */
    public String getDisplaySuccessRatio() {
        return String.format("%.1f%%", getSuccessRatio());
    }
    
    /**
     * Get display-friendly total cost
     * @return formatted total cost
     */
    public String getDisplayTotalCost() {
        if (totalCost == null || totalCost.compareTo(BigDecimal.ZERO) == 0) {
            return "Free";
        }
        return "$" + totalCost.toString();
    }
    
    /**
     * Get display-friendly average cost
     * @return formatted average cost
     */
    public String getDisplayAverageCost() {
        BigDecimal avg = getAverageCostPerQuery();
        if (avg.compareTo(BigDecimal.ZERO) == 0) {
            return "Free";
        }
        return "$" + avg.toString();
    }
    
    /**
     * Get display-friendly average tokens
     * @return formatted average tokens
     */
    public String getDisplayAverageTokens() {
        return String.format("%.0f", getAverageTokensPerQuery());
    }
    
    /**
     * Check if the user is an active user (has queries this week)
     * @return true if active
     */
    public boolean isActiveUser() {
        return queriesThisWeek != null && queriesThisWeek > 0;
    }
    
    /**
     * Check if the user is a heavy user (more than 50 queries this month)
     * @return true if heavy user
     */
    public boolean isHeavyUser() {
        return queriesThisMonth != null && queriesThisMonth > 50;
    }
    
    /**
     * Check if the user has cost concerns (spent more than $5 this month)
     * @return true if cost concerns
     */
    public boolean hasCostConcerns() {
        return costThisMonth != null && costThisMonth.compareTo(new BigDecimal("5.00")) > 0;
    }
    
    /**
     * Get user activity level description
     * @return activity level description
     */
    public String getActivityLevel() {
        if (queriesThisMonth == null || queriesThisMonth == 0) {
            return "Inactive";
        } else if (queriesThisMonth < 5) {
            return "Light";
        } else if (queriesThisMonth < 20) {
            return "Moderate";
        } else if (queriesThisMonth < 50) {
            return "Active";
        } else {
            return "Heavy";
        }
    }
    
    /**
     * Get efficiency rating based on cache hit ratio and success ratio
     * @return efficiency rating (Poor, Fair, Good, Excellent)
     */
    public String getEfficiencyRating() {
        double cacheRatio = getCacheHitRatio();
        double successRatio = getSuccessRatio();
        double combinedScore = (cacheRatio + successRatio) / 2.0;
        
        if (combinedScore >= 80) {
            return "Excellent";
        } else if (combinedScore >= 60) {
            return "Good";
        } else if (combinedScore >= 40) {
            return "Fair";
        } else {
            return "Poor";
        }
    }
    
    /**
     * Get summary highlights
     * @return formatted summary text
     */
    public String getSummaryHighlights() {
        if (totalQueries == null || totalQueries == 0) {
            return "No queries found.";
        }
        
        StringBuilder highlights = new StringBuilder();
        highlights.append(totalQueries).append(" total queries, ");
        highlights.append(getDisplayCacheHitRatio()).append(" cache hit rate, ");
        highlights.append(getDisplaySuccessRatio()).append(" success rate");
        
        if (totalCost != null && totalCost.compareTo(BigDecimal.ZERO) > 0) {
            highlights.append(", ").append(getDisplayTotalCost()).append(" total cost");
        }
        
        return highlights.toString();
    }
    
    /**
     * Get usage trend description
     * @return trend description
     */
    public String getUsageTrend() {
        if (queriesThisWeek == null || queriesThisMonth == null) {
            return "Unknown";
        }
        
        // Estimate weekly average for the month
        double weeklyAverage = queriesThisMonth.doubleValue() / 4.0;
        
        if (queriesThisWeek > weeklyAverage * 1.2) {
            return "Increasing";
        } else if (queriesThisWeek < weeklyAverage * 0.8) {
            return "Decreasing";
        } else {
            return "Stable";
        }
    }
    
    /**
     * Check if there's an error in the summary
     * @return true if error exists
     */
    public boolean hasError() {
        return errorMessage != null && !errorMessage.isEmpty();
    }
    
    /**
     * Create a summary for a new user (no history)
     * @return new user summary
     */
    public static NlsHistorySummary forNewUser() {
        NlsHistorySummary summary = new NlsHistorySummary();
        summary.totalQueries = 0;
        summary.cachedQueries = 0;
        summary.successfulQueries = 0;
        summary.failedQueries = 0;
        summary.totalCost = BigDecimal.ZERO;
        summary.totalTokens = 0;
        summary.queriesThisWeek = 0;
        summary.queriesThisMonth = 0;
        summary.costThisWeek = BigDecimal.ZERO;
        summary.costThisMonth = BigDecimal.ZERO;
        return summary;
    }
    
    @Override
    public String toString() {
        return "NlsHistorySummary{" +
                "totalQueries=" + totalQueries +
                ", cacheHitRatio=" + getDisplayCacheHitRatio() +
                ", successRatio=" + getDisplaySuccessRatio() +
                ", totalCost=" + getDisplayTotalCost() +
                ", activityLevel='" + getActivityLevel() + '\'' +
                ", efficiencyRating='" + getEfficiencyRating() + '\'' +
                ", usageTrend='" + getUsageTrend() + '\'' +
                '}';
    }
}