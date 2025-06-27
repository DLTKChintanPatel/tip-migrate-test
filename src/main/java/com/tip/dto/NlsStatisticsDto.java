package com.tip.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

/**
 * DTO for NLS usage statistics and analytics
 */
public class NlsStatisticsDto {

    @JsonProperty("reportGeneratedAt")
    private LocalDateTime reportGeneratedAt;

    @JsonProperty("periodStart")
    private LocalDateTime periodStart;

    @JsonProperty("periodEnd")
    private LocalDateTime periodEnd;

    @JsonProperty("totalQueries")
    private Long totalQueries;

    @JsonProperty("uniqueUsers")
    private Long uniqueUsers;

    @JsonProperty("totalTokens")
    private Long totalTokens;

    @JsonProperty("totalCost")
    private BigDecimal totalCost;

    @JsonProperty("averageTokensPerQuery")
    private Double averageTokensPerQuery;

    @JsonProperty("averageCostPerQuery")
    private BigDecimal averageCostPerQuery;

    @JsonProperty("moduleStatistics")
    private List<ModuleStatistic> moduleStatistics;

    @JsonProperty("aiModelStatistics")
    private List<AiModelStatistic> aiModelStatistics;

    @JsonProperty("dailyUsage")
    private List<DailyUsage> dailyUsage;

    // Constructors
    public NlsStatisticsDto() {
        this.reportGeneratedAt = LocalDateTime.now();
    }

    public NlsStatisticsDto(LocalDateTime periodStart, LocalDateTime periodEnd) {
        this();
        this.periodStart = periodStart;
        this.periodEnd = periodEnd;
    }

    // Nested classes for statistics
    public static class ModuleStatistic {
        @JsonProperty("moduleType")
        private String moduleType;

        @JsonProperty("queryCount")
        private Long queryCount;

        @JsonProperty("totalTokens")
        private Long totalTokens;

        @JsonProperty("totalCost")
        private BigDecimal totalCost;

        @JsonProperty("averageTokensPerQuery")
        private Double averageTokensPerQuery;

        // Constructors
        public ModuleStatistic() {}

        public ModuleStatistic(String moduleType, Long queryCount, Long totalTokens, BigDecimal totalCost) {
            this.moduleType = moduleType;
            this.queryCount = queryCount;
            this.totalTokens = totalTokens;
            this.totalCost = totalCost;
            if (queryCount > 0 && totalTokens != null) {
                this.averageTokensPerQuery = totalTokens.doubleValue() / queryCount;
            }
        }

        // Getters and setters
        public String getModuleType() { return moduleType; }
        public void setModuleType(String moduleType) { this.moduleType = moduleType; }
        public Long getQueryCount() { return queryCount; }
        public void setQueryCount(Long queryCount) { this.queryCount = queryCount; }
        public Long getTotalTokens() { return totalTokens; }
        public void setTotalTokens(Long totalTokens) { this.totalTokens = totalTokens; }
        public BigDecimal getTotalCost() { return totalCost; }
        public void setTotalCost(BigDecimal totalCost) { this.totalCost = totalCost; }
        public Double getAverageTokensPerQuery() { return averageTokensPerQuery; }
        public void setAverageTokensPerQuery(Double averageTokensPerQuery) { this.averageTokensPerQuery = averageTokensPerQuery; }
    }

    public static class AiModelStatistic {
        @JsonProperty("aiModel")
        private String aiModel;

        @JsonProperty("queryCount")
        private Long queryCount;

        @JsonProperty("totalTokens")
        private Long totalTokens;

        @JsonProperty("totalCost")
        private BigDecimal totalCost;

        // Constructors
        public AiModelStatistic() {}

        public AiModelStatistic(String aiModel, Long queryCount, Long totalTokens, BigDecimal totalCost) {
            this.aiModel = aiModel;
            this.queryCount = queryCount;
            this.totalTokens = totalTokens;
            this.totalCost = totalCost;
        }

        // Getters and setters
        public String getAiModel() { return aiModel; }
        public void setAiModel(String aiModel) { this.aiModel = aiModel; }
        public Long getQueryCount() { return queryCount; }
        public void setQueryCount(Long queryCount) { this.queryCount = queryCount; }
        public Long getTotalTokens() { return totalTokens; }
        public void setTotalTokens(Long totalTokens) { this.totalTokens = totalTokens; }
        public BigDecimal getTotalCost() { return totalCost; }
        public void setTotalCost(BigDecimal totalCost) { this.totalCost = totalCost; }
    }

    public static class DailyUsage {
        @JsonProperty("date")
        private LocalDateTime date;

        @JsonProperty("queryCount")
        private Long queryCount;

        @JsonProperty("totalCost")
        private BigDecimal totalCost;

        // Constructors
        public DailyUsage() {}

        public DailyUsage(LocalDateTime date, Long queryCount, BigDecimal totalCost) {
            this.date = date;
            this.queryCount = queryCount;
            this.totalCost = totalCost;
        }

        // Getters and setters
        public LocalDateTime getDate() { return date; }
        public void setDate(LocalDateTime date) { this.date = date; }
        public Long getQueryCount() { return queryCount; }
        public void setQueryCount(Long queryCount) { this.queryCount = queryCount; }
        public BigDecimal getTotalCost() { return totalCost; }
        public void setTotalCost(BigDecimal totalCost) { this.totalCost = totalCost; }
    }

    // Main getters and setters
    public LocalDateTime getReportGeneratedAt() {
        return reportGeneratedAt;
    }

    public void setReportGeneratedAt(LocalDateTime reportGeneratedAt) {
        this.reportGeneratedAt = reportGeneratedAt;
    }

    public LocalDateTime getPeriodStart() {
        return periodStart;
    }

    public void setPeriodStart(LocalDateTime periodStart) {
        this.periodStart = periodStart;
    }

    public LocalDateTime getPeriodEnd() {
        return periodEnd;
    }

    public void setPeriodEnd(LocalDateTime periodEnd) {
        this.periodEnd = periodEnd;
    }

    public Long getTotalQueries() {
        return totalQueries;
    }

    public void setTotalQueries(Long totalQueries) {
        this.totalQueries = totalQueries;
    }

    public Long getUniqueUsers() {
        return uniqueUsers;
    }

    public void setUniqueUsers(Long uniqueUsers) {
        this.uniqueUsers = uniqueUsers;
    }

    public Long getTotalTokens() {
        return totalTokens;
    }

    public void setTotalTokens(Long totalTokens) {
        this.totalTokens = totalTokens;
    }

    public BigDecimal getTotalCost() {
        return totalCost;
    }

    public void setTotalCost(BigDecimal totalCost) {
        this.totalCost = totalCost;
    }

    public Double getAverageTokensPerQuery() {
        return averageTokensPerQuery;
    }

    public void setAverageTokensPerQuery(Double averageTokensPerQuery) {
        this.averageTokensPerQuery = averageTokensPerQuery;
    }

    public BigDecimal getAverageCostPerQuery() {
        return averageCostPerQuery;
    }

    public void setAverageCostPerQuery(BigDecimal averageCostPerQuery) {
        this.averageCostPerQuery = averageCostPerQuery;
    }

    public List<ModuleStatistic> getModuleStatistics() {
        return moduleStatistics;
    }

    public void setModuleStatistics(List<ModuleStatistic> moduleStatistics) {
        this.moduleStatistics = moduleStatistics;
    }

    public List<AiModelStatistic> getAiModelStatistics() {
        return aiModelStatistics;
    }

    public void setAiModelStatistics(List<AiModelStatistic> aiModelStatistics) {
        this.aiModelStatistics = aiModelStatistics;
    }

    public List<DailyUsage> getDailyUsage() {
        return dailyUsage;
    }

    public void setDailyUsage(List<DailyUsage> dailyUsage) {
        this.dailyUsage = dailyUsage;
    }

    /**
     * Calculate averages based on totals
     */
    public void calculateAverages() {
        if (totalQueries != null && totalQueries > 0) {
            if (totalTokens != null) {
                this.averageTokensPerQuery = totalTokens.doubleValue() / totalQueries;
            }
            if (totalCost != null) {
                this.averageCostPerQuery = totalCost.divide(BigDecimal.valueOf(totalQueries), 4, BigDecimal.ROUND_HALF_UP);
            }
        }
    }

    @Override
    public String toString() {
        return "NlsStatisticsDto{" +
                "reportGeneratedAt=" + reportGeneratedAt +
                ", periodStart=" + periodStart +
                ", periodEnd=" + periodEnd +
                ", totalQueries=" + totalQueries +
                ", uniqueUsers=" + uniqueUsers +
                ", totalTokens=" + totalTokens +
                ", totalCost=" + totalCost +
                '}';
    }
}