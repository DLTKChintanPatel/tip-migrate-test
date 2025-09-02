package com.tiptech.documentationengine.dto;

import java.util.*;

/**
 * Quality metrics for documentation assessment
 */
public class DocumentQualityMetrics {
    
    private double overallScore = 0.0;
    private CompletenessMetrics completeness;
    private AccuracyMetrics accuracy;
    private ClarityMetrics clarity;
    private MaintenanceMetrics maintenance;
    private List<QualityIssue> issues = new ArrayList<>();
    private Map<String, Double> categoryScores = new HashMap<>();
    private Date assessedAt;
    
    public DocumentQualityMetrics() {
        this.assessedAt = new Date();
        this.completeness = new CompletenessMetrics();
        this.accuracy = new AccuracyMetrics();
        this.clarity = new ClarityMetrics();
        this.maintenance = new MaintenanceMetrics();
    }
    
    // Getters and Setters
    public double getOverallScore() { return overallScore; }
    public void setOverallScore(double overallScore) { this.overallScore = overallScore; }
    
    public CompletenessMetrics getCompleteness() { return completeness; }
    public void setCompleteness(CompletenessMetrics completeness) { this.completeness = completeness; }
    
    public AccuracyMetrics getAccuracy() { return accuracy; }
    public void setAccuracy(AccuracyMetrics accuracy) { this.accuracy = accuracy; }
    
    public ClarityMetrics getClarity() { return clarity; }
    public void setClarity(ClarityMetrics clarity) { this.clarity = clarity; }
    
    public MaintenanceMetrics getMaintenance() { return maintenance; }
    public void setMaintenance(MaintenanceMetrics maintenance) { this.maintenance = maintenance; }
    
    public List<QualityIssue> getIssues() { return issues; }
    public void setIssues(List<QualityIssue> issues) { this.issues = issues; }
    
    public Map<String, Double> getCategoryScores() { return categoryScores; }
    public void setCategoryScores(Map<String, Double> categoryScores) { this.categoryScores = categoryScores; }
    
    public Date getAssessedAt() { return assessedAt; }
    public void setAssessedAt(Date assessedAt) { this.assessedAt = assessedAt; }
    
    // Helper methods
    public void addIssue(QualityIssue issue) {
        this.issues.add(issue);
    }
    
    public void setCategoryScore(String category, double score) {
        this.categoryScores.put(category, score);
    }
    
    public double getCategoryScore(String category) {
        return this.categoryScores.getOrDefault(category, 0.0);
    }
    
    /**
     * Calculate overall quality score from category scores
     */
    public void calculateOverallScore() {
        double completenessWeight = 0.3;
        double accuracyWeight = 0.25;
        double clarityWeight = 0.25;
        double maintenanceWeight = 0.2;
        
        this.overallScore = (completeness.getScore() * completenessWeight) +
                           (accuracy.getScore() * accuracyWeight) +
                           (clarity.getScore() * clarityWeight) +
                           (maintenance.getScore() * maintenanceWeight);
        
        // Store individual category scores
        setCategoryScore("completeness", completeness.getScore());
        setCategoryScore("accuracy", accuracy.getScore());
        setCategoryScore("clarity", clarity.getScore());
        setCategoryScore("maintenance", maintenance.getScore());
    }
    
    /**
     * Completeness metrics
     */
    public static class CompletenessMetrics {
        private double score = 0.0;
        private boolean hasTitle = false;
        private boolean hasIntroduction = false;
        private boolean hasConclusion = false;
        private boolean hasCodeExamples = false;
        private boolean hasMetadata = false;
        private int sectionCount = 0;
        private int minimumSections = 3;
        
        // Getters and Setters
        public double getScore() { return score; }
        public void setScore(double score) { this.score = score; }
        
        public boolean isHasTitle() { return hasTitle; }
        public void setHasTitle(boolean hasTitle) { this.hasTitle = hasTitle; }
        
        public boolean isHasIntroduction() { return hasIntroduction; }
        public void setHasIntroduction(boolean hasIntroduction) { this.hasIntroduction = hasIntroduction; }
        
        public boolean isHasConclusion() { return hasConclusion; }
        public void setHasConclusion(boolean hasConclusion) { this.hasConclusion = hasConclusion; }
        
        public boolean isHasCodeExamples() { return hasCodeExamples; }
        public void setHasCodeExamples(boolean hasCodeExamples) { this.hasCodeExamples = hasCodeExamples; }
        
        public boolean isHasMetadata() { return hasMetadata; }
        public void setHasMetadata(boolean hasMetadata) { this.hasMetadata = hasMetadata; }
        
        public int getSectionCount() { return sectionCount; }
        public void setSectionCount(int sectionCount) { this.sectionCount = sectionCount; }
        
        public int getMinimumSections() { return minimumSections; }
        public void setMinimumSections(int minimumSections) { this.minimumSections = minimumSections; }
        
        /**
         * Calculate completeness score based on available elements
         */
        public void calculateScore() {
            double totalPoints = 0.0;
            double maxPoints = 6.0;
            
            if (hasTitle) totalPoints += 1.0;
            if (hasIntroduction) totalPoints += 1.0;
            if (hasConclusion) totalPoints += 1.0;
            if (hasCodeExamples) totalPoints += 1.0;
            if (hasMetadata) totalPoints += 1.0;
            if (sectionCount >= minimumSections) totalPoints += 1.0;
            
            this.score = (totalPoints / maxPoints) * 100.0;
        }
    }
    
    /**
     * Accuracy metrics
     */
    public static class AccuracyMetrics {
        private double score = 0.0;
        private int brokenLinksCount = 0;
        private int validatedCodeSnippets = 0;
        private int totalCodeSnippets = 0;
        private boolean hasRecentUpdates = false;
        private int outofDateReferences = 0;
        
        // Getters and Setters
        public double getScore() { return score; }
        public void setScore(double score) { this.score = score; }
        
        public int getBrokenLinksCount() { return brokenLinksCount; }
        public void setBrokenLinksCount(int brokenLinksCount) { this.brokenLinksCount = brokenLinksCount; }
        
        public int getValidatedCodeSnippets() { return validatedCodeSnippets; }
        public void setValidatedCodeSnippets(int validatedCodeSnippets) { this.validatedCodeSnippets = validatedCodeSnippets; }
        
        public int getTotalCodeSnippets() { return totalCodeSnippets; }
        public void setTotalCodeSnippets(int totalCodeSnippets) { this.totalCodeSnippets = totalCodeSnippets; }
        
        public boolean isHasRecentUpdates() { return hasRecentUpdates; }
        public void setHasRecentUpdates(boolean hasRecentUpdates) { this.hasRecentUpdates = hasRecentUpdates; }
        
        public int getOutofDateReferences() { return outofDateReferences; }
        public void setOutofDateReferences(int outofDateReferences) { this.outofDateReferences = outofDateReferences; }
        
        /**
         * Calculate accuracy score
         */
        public void calculateScore() {
            double totalPoints = 0.0;
            double maxPoints = 4.0;
            
            // No broken links = 1 point
            if (brokenLinksCount == 0) totalPoints += 1.0;
            
            // High ratio of validated code = 1 point
            if (totalCodeSnippets > 0) {
                double codeValidationRatio = (double) validatedCodeSnippets / totalCodeSnippets;
                if (codeValidationRatio > 0.8) totalPoints += 1.0;
            } else {
                totalPoints += 0.5; // Partial credit if no code snippets
            }
            
            // Recent updates = 1 point
            if (hasRecentUpdates) totalPoints += 1.0;
            
            // No out-of-date references = 1 point
            if (outofDateReferences == 0) totalPoints += 1.0;
            
            this.score = (totalPoints / maxPoints) * 100.0;
        }
    }
    
    /**
     * Clarity metrics
     */
    public static class ClarityMetrics {
        private double score = 0.0;
        private double readabilityScore = 0.0;
        private boolean hasGoodStructure = false;
        private boolean hasConsistentFormatting = false;
        private int averageWordsPerSentence = 0;
        private int targetWordsPerSentence = 20;
        
        // Getters and Setters
        public double getScore() { return score; }
        public void setScore(double score) { this.score = score; }
        
        public double getReadabilityScore() { return readabilityScore; }
        public void setReadabilityScore(double readabilityScore) { this.readabilityScore = readabilityScore; }
        
        public boolean isHasGoodStructure() { return hasGoodStructure; }
        public void setHasGoodStructure(boolean hasGoodStructure) { this.hasGoodStructure = hasGoodStructure; }
        
        public boolean isHasConsistentFormatting() { return hasConsistentFormatting; }
        public void setHasConsistentFormatting(boolean hasConsistentFormatting) { this.hasConsistentFormatting = hasConsistentFormatting; }
        
        public int getAverageWordsPerSentence() { return averageWordsPerSentence; }
        public void setAverageWordsPerSentence(int averageWordsPerSentence) { this.averageWordsPerSentence = averageWordsPerSentence; }
        
        public int getTargetWordsPerSentence() { return targetWordsPerSentence; }
        public void setTargetWordsPerSentence(int targetWordsPerSentence) { this.targetWordsPerSentence = targetWordsPerSentence; }
        
        /**
         * Calculate clarity score
         */
        public void calculateScore() {
            double totalPoints = 0.0;
            double maxPoints = 4.0;
            
            // Good readability score = 1 point
            if (readabilityScore >= 60.0) totalPoints += 1.0;
            
            // Good structure = 1 point
            if (hasGoodStructure) totalPoints += 1.0;
            
            // Consistent formatting = 1 point
            if (hasConsistentFormatting) totalPoints += 1.0;
            
            // Appropriate sentence length = 1 point
            if (averageWordsPerSentence > 0 && 
                Math.abs(averageWordsPerSentence - targetWordsPerSentence) <= 10) {
                totalPoints += 1.0;
            }
            
            this.score = (totalPoints / maxPoints) * 100.0;
        }
    }
    
    /**
     * Maintenance metrics
     */
    public static class MaintenanceMetrics {
        private double score = 0.0;
        private Date lastUpdated;
        private int daysSinceLastUpdate = 0;
        private int maxDaysWithoutUpdate = 90;
        private boolean hasVersionControl = false;
        private boolean hasChangeLog = false;
        
        // Getters and Setters
        public double getScore() { return score; }
        public void setScore(double score) { this.score = score; }
        
        public Date getLastUpdated() { return lastUpdated; }
        public void setLastUpdated(Date lastUpdated) { this.lastUpdated = lastUpdated; }
        
        public int getDaysSinceLastUpdate() { return daysSinceLastUpdate; }
        public void setDaysSinceLastUpdate(int daysSinceLastUpdate) { this.daysSinceLastUpdate = daysSinceLastUpdate; }
        
        public int getMaxDaysWithoutUpdate() { return maxDaysWithoutUpdate; }
        public void setMaxDaysWithoutUpdate(int maxDaysWithoutUpdate) { this.maxDaysWithoutUpdate = maxDaysWithoutUpdate; }
        
        public boolean isHasVersionControl() { return hasVersionControl; }
        public void setHasVersionControl(boolean hasVersionControl) { this.hasVersionControl = hasVersionControl; }
        
        public boolean isHasChangeLog() { return hasChangeLog; }
        public void setHasChangeLog(boolean hasChangeLog) { this.hasChangeLog = hasChangeLog; }
        
        /**
         * Calculate maintenance score
         */
        public void calculateScore() {
            double totalPoints = 0.0;
            double maxPoints = 3.0;
            
            // Recent updates = 1 point
            if (daysSinceLastUpdate <= maxDaysWithoutUpdate) totalPoints += 1.0;
            
            // Version control = 1 point
            if (hasVersionControl) totalPoints += 1.0;
            
            // Change log = 1 point
            if (hasChangeLog) totalPoints += 1.0;
            
            this.score = (totalPoints / maxPoints) * 100.0;
        }
    }
    
    /**
     * Quality issue representation
     */
    public static class QualityIssue {
        private String category;
        private String description;
        private Severity severity;
        private String suggestion;
        
        public enum Severity {
            LOW, MEDIUM, HIGH, CRITICAL
        }
        
        public QualityIssue() {}
        
        public QualityIssue(String category, String description, Severity severity) {
            this.category = category;
            this.description = description;
            this.severity = severity;
        }
        
        // Getters and Setters
        public String getCategory() { return category; }
        public void setCategory(String category) { this.category = category; }
        
        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }
        
        public Severity getSeverity() { return severity; }
        public void setSeverity(Severity severity) { this.severity = severity; }
        
        public String getSuggestion() { return suggestion; }
        public void setSuggestion(String suggestion) { this.suggestion = suggestion; }
    }
}