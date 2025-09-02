package com.tiptech.documentationengine.quality;

import com.tiptech.documentationengine.dto.*;
import org.springframework.stereotype.Service;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.regex.Pattern;
import java.util.regex.Matcher;

/**
 * Service for analyzing and scoring documentation quality
 * Provides comprehensive quality assessment with metrics and recommendations
 */
@Service
public class DocumentQualityService {
    
    private static final Logger logger = LogManager.getLogger(DocumentQualityService.class);
    
    // Cache for quality metrics
    private final Map<String, DocumentQualityMetrics> qualityCache = new ConcurrentHashMap<>();
    
    // Readability patterns
    private final Pattern sentencePattern = Pattern.compile("[.!?]+");
    private final Pattern wordPattern = Pattern.compile("\\b\\w+\\b");
    private final Pattern complexWordPattern = Pattern.compile("\\b\\w{7,}\\b");
    
    /**
     * Analyze document quality and return comprehensive metrics
     */
    public DocumentQualityMetrics analyzeDocument(ParsedDocumentResponse document) {
        logger.debug("Analyzing quality for document: {}", document.getDocumentId());
        
        DocumentQualityMetrics metrics = new DocumentQualityMetrics();
        
        try {
            // Analyze completeness
            analyzeCompleteness(document, metrics.getCompleteness());
            
            // Analyze accuracy
            analyzeAccuracy(document, metrics.getAccuracy());
            
            // Analyze clarity
            analyzeClarity(document, metrics.getClarity());
            
            // Analyze maintenance
            analyzeMaintenance(document, metrics.getMaintenance());
            
            // Calculate overall score
            metrics.calculateOverallScore();
            
            // Generate quality issues and recommendations
            generateQualityIssues(document, metrics);
            
            // Cache the results
            qualityCache.put(document.getDocumentId(), metrics);
            
            logger.debug("Quality analysis completed for document {} with score: {}", 
                        document.getDocumentId(), metrics.getOverallScore());
            
        } catch (Exception e) {
            logger.error("Error analyzing document quality for {}: {}", 
                        document.getDocumentId(), e.getMessage(), e);
            
            // Return default metrics on error
            metrics.setOverallScore(0.0);
            metrics.addIssue(new DocumentQualityMetrics.QualityIssue(
                "analysis_error", 
                "Failed to analyze document quality: " + e.getMessage(),
                DocumentQualityMetrics.QualityIssue.Severity.HIGH
            ));
        }
        
        return metrics;
    }
    
    /**
     * Get cached quality metrics for a document
     */
    public DocumentQualityMetrics getQualityMetrics(String documentId) {
        return qualityCache.get(documentId);
    }
    
    /**
     * Get quality statistics across all documents
     */
    public DocumentQualityStats getQualityStatistics() {
        DocumentQualityStats stats = new DocumentQualityStats();
        
        if (qualityCache.isEmpty()) {
            stats.setAverageScore(0.0);
            stats.setScoreDistribution(new HashMap<>());
            return stats;
        }
        
        List<Double> scores = qualityCache.values().stream()
            .mapToDouble(DocumentQualityMetrics::getOverallScore)
            .boxed()
            .toList();
        
        // Calculate average
        double average = scores.stream().mapToDouble(Double::doubleValue).average().orElse(0.0);
        stats.setAverageScore(average);
        
        // Calculate distribution
        Map<String, Integer> distribution = new HashMap<>();
        for (double score : scores) {
            String range = getScoreRange(score);
            distribution.merge(range, 1, Integer::sum);
        }
        stats.setScoreDistribution(distribution);
        
        // Calculate other statistics
        stats.setTotalDocuments(qualityCache.size());
        stats.setHighQualityCount((int) scores.stream().filter(s -> s >= 80.0).count());
        stats.setMediumQualityCount((int) scores.stream().filter(s -> s >= 60.0 && s < 80.0).count());
        stats.setLowQualityCount((int) scores.stream().filter(s -> s < 60.0).count());
        
        return stats;
    }
    
    /**
     * Analyze document completeness
     */
    private void analyzeCompleteness(ParsedDocumentResponse document, DocumentQualityMetrics.CompletenessMetrics completeness) {
        // Check for title
        completeness.setHasTitle(document.getTitle() != null && !document.getTitle().trim().isEmpty());
        
        // Check for introduction (first section or content starting)
        boolean hasIntro = false;
        if (document.getContent() != null && document.getContent().length() > 100) {
            hasIntro = true;
        } else if (!document.getSections().isEmpty()) {
            String firstSectionContent = document.getSections().get(0).getContent();
            hasIntro = firstSectionContent != null && firstSectionContent.length() > 50;
        }
        completeness.setHasIntroduction(hasIntro);
        
        // Check for conclusion (last section analysis)
        boolean hasConclusion = false;
        if (!document.getSections().isEmpty()) {
            ParsedDocumentResponse.DocumentSection lastSection = document.getSections().get(document.getSections().size() - 1);
            String lastTitle = lastSection.getTitle().toLowerCase();
            hasConclusion = lastTitle.contains("conclusion") || lastTitle.contains("summary") || 
                           lastTitle.contains("wrap") || lastSection.getContent().length() > 100;
        }
        completeness.setHasConclusion(hasConclusion);
        
        // Check for code examples
        completeness.setHasCodeExamples(!document.getCodeSnippets().isEmpty());
        
        // Check for metadata
        completeness.setHasMetadata(!document.getMetadata().isEmpty());
        
        // Count sections
        completeness.setSectionCount(document.getSections().size());
        
        // Calculate completeness score
        completeness.calculateScore();
    }
    
    /**
     * Analyze document accuracy
     */
    private void analyzeAccuracy(ParsedDocumentResponse document, DocumentQualityMetrics.AccuracyMetrics accuracy) {
        // Count code snippets
        accuracy.setTotalCodeSnippets(document.getCodeSnippets().size());
        
        // Count validated code snippets
        int validatedCount = (int) document.getCodeSnippets().stream()
            .filter(ParsedDocumentResponse.CodeSnippet::isValidated)
            .count();
        accuracy.setValidatedCodeSnippets(validatedCount);
        
        // Check for recent updates (analyze metadata for dates)
        boolean hasRecentUpdates = checkForRecentUpdates(document);
        accuracy.setHasRecentUpdates(hasRecentUpdates);
        
        // Count broken links (would require actual validation in production)
        int brokenLinks = countSuspiciousLinks(document);
        accuracy.setBrokenLinksCount(brokenLinks);
        
        // Count out-of-date references
        int outdatedRefs = countOutdatedReferences(document);
        accuracy.setOutofDateReferences(outdatedRefs);
        
        // Calculate accuracy score
        accuracy.calculateScore();
    }
    
    /**
     * Analyze document clarity
     */
    private void analyzeClarity(ParsedDocumentResponse document, DocumentQualityMetrics.ClarityMetrics clarity) {
        String content = document.getContent();
        if (content == null || content.isEmpty()) {
            clarity.setScore(0.0);
            return;
        }
        
        // Calculate readability score (simplified Flesch Reading Ease)
        double readabilityScore = calculateReadabilityScore(content);
        clarity.setReadabilityScore(readabilityScore);
        
        // Check for good structure
        boolean hasGoodStructure = document.getSections().size() >= 3 && 
                                  document.getTitle() != null &&
                                  !document.getTitle().isEmpty();
        clarity.setHasGoodStructure(hasGoodStructure);
        
        // Check for consistent formatting (heuristic based on section titles)
        boolean hasConsistentFormatting = checkConsistentFormatting(document);
        clarity.setHasConsistentFormatting(hasConsistentFormatting);
        
        // Calculate average words per sentence
        int avgWordsPerSentence = calculateAverageWordsPerSentence(content);
        clarity.setAverageWordsPerSentence(avgWordsPerSentence);
        
        // Calculate clarity score
        clarity.calculateScore();
    }
    
    /**
     * Analyze document maintenance
     */
    private void analyzeMaintenance(ParsedDocumentResponse document, DocumentQualityMetrics.MaintenanceMetrics maintenance) {
        // Check for version control indicators
        boolean hasVersionControl = document.getMetadata().containsKey("version") ||
                                   document.getContent().toLowerCase().contains("version") ||
                                   document.getSourceUrl().contains("git");
        maintenance.setHasVersionControl(hasVersionControl);
        
        // Check for change log
        boolean hasChangeLog = document.getContent().toLowerCase().contains("changelog") ||
                              document.getContent().toLowerCase().contains("change log") ||
                              document.getSections().stream()
                                .anyMatch(section -> section.getTitle().toLowerCase().contains("change"));
        maintenance.setHasChangeLog(hasChangeLog);
        
        // Estimate days since last update (simplified)
        Date lastUpdated = document.getParsedAt();
        if (lastUpdated != null) {
            maintenance.setLastUpdated(lastUpdated);
            long daysSince = (System.currentTimeMillis() - lastUpdated.getTime()) / (1000 * 60 * 60 * 24);
            maintenance.setDaysSinceLastUpdate((int) daysSince);
        }
        
        // Calculate maintenance score
        maintenance.calculateScore();
    }
    
    /**
     * Generate quality issues and recommendations
     */
    private void generateQualityIssues(ParsedDocumentResponse document, DocumentQualityMetrics metrics) {
        List<DocumentQualityMetrics.QualityIssue> issues = new ArrayList<>();
        
        // Completeness issues
        if (!metrics.getCompleteness().isHasTitle()) {
            issues.add(new DocumentQualityMetrics.QualityIssue(
                "completeness",
                "Document lacks a clear title",
                DocumentQualityMetrics.QualityIssue.Severity.HIGH
            ));
        }
        
        if (!metrics.getCompleteness().isHasIntroduction()) {
            issues.add(new DocumentQualityMetrics.QualityIssue(
                "completeness",
                "Document lacks an introduction section",
                DocumentQualityMetrics.QualityIssue.Severity.MEDIUM
            ));
        }
        
        if (metrics.getCompleteness().getSectionCount() < 3) {
            issues.add(new DocumentQualityMetrics.QualityIssue(
                "completeness",
                "Document has too few sections for comprehensive coverage",
                DocumentQualityMetrics.QualityIssue.Severity.MEDIUM
            ));
        }
        
        // Accuracy issues
        if (metrics.getAccuracy().getBrokenLinksCount() > 0) {
            issues.add(new DocumentQualityMetrics.QualityIssue(
                "accuracy",
                String.format("Document contains %d potentially broken links", 
                            metrics.getAccuracy().getBrokenLinksCount()),
                DocumentQualityMetrics.QualityIssue.Severity.HIGH
            ));
        }
        
        if (metrics.getAccuracy().getTotalCodeSnippets() > 0 && 
            metrics.getAccuracy().getValidatedCodeSnippets() == 0) {
            issues.add(new DocumentQualityMetrics.QualityIssue(
                "accuracy",
                "Code snippets have not been validated",
                DocumentQualityMetrics.QualityIssue.Severity.MEDIUM
            ));
        }
        
        // Clarity issues
        if (metrics.getClarity().getReadabilityScore() < 50.0) {
            issues.add(new DocumentQualityMetrics.QualityIssue(
                "clarity",
                "Document has poor readability score - consider simplifying language",
                DocumentQualityMetrics.QualityIssue.Severity.MEDIUM
            ));
        }
        
        if (metrics.getClarity().getAverageWordsPerSentence() > 30) {
            issues.add(new DocumentQualityMetrics.QualityIssue(
                "clarity",
                "Sentences are too long on average - consider breaking them down",
                DocumentQualityMetrics.QualityIssue.Severity.LOW
            ));
        }
        
        // Maintenance issues
        if (metrics.getMaintenance().getDaysSinceLastUpdate() > 180) {
            issues.add(new DocumentQualityMetrics.QualityIssue(
                "maintenance",
                "Document hasn't been updated in over 6 months",
                DocumentQualityMetrics.QualityIssue.Severity.HIGH
            ));
        }
        
        if (!metrics.getMaintenance().isHasVersionControl()) {
            issues.add(new DocumentQualityMetrics.QualityIssue(
                "maintenance",
                "Document lacks version control information",
                DocumentQualityMetrics.QualityIssue.Severity.MEDIUM
            ));
        }
        
        metrics.setIssues(issues);
    }
    
    /**
     * Calculate simplified readability score
     */
    private double calculateReadabilityScore(String content) {
        if (content == null || content.trim().isEmpty()) {
            return 0.0;
        }
        
        // Count sentences
        String[] sentences = sentencePattern.split(content);
        int sentenceCount = Math.max(1, sentences.length);
        
        // Count words
        Matcher wordMatcher = wordPattern.matcher(content);
        int wordCount = 0;
        while (wordMatcher.find()) {
            wordCount++;
        }
        
        // Count syllables (simplified: count vowel groups)
        int syllableCount = 0;
        for (String word : content.split("\\s+")) {
            syllableCount += countSyllables(word);
        }
        
        if (wordCount == 0 || sentenceCount == 0) {
            return 0.0;
        }
        
        // Simplified Flesch Reading Ease formula
        double avgWordsPerSentence = (double) wordCount / sentenceCount;
        double avgSyllablesPerWord = (double) syllableCount / wordCount;
        
        double score = 206.835 - (1.015 * avgWordsPerSentence) - (84.6 * avgSyllablesPerWord);
        
        // Clamp between 0 and 100
        return Math.max(0.0, Math.min(100.0, score));
    }
    
    /**
     * Count syllables in a word (simplified)
     */
    private int countSyllables(String word) {
        if (word == null || word.isEmpty()) return 0;
        
        word = word.toLowerCase().replaceAll("[^a-z]", "");
        if (word.isEmpty()) return 0;
        
        int syllables = 0;
        boolean previousWasVowel = false;
        
        for (char c : word.toCharArray()) {
            boolean isVowel = "aeiouy".indexOf(c) >= 0;
            if (isVowel && !previousWasVowel) {
                syllables++;
            }
            previousWasVowel = isVowel;
        }
        
        // Handle silent 'e'
        if (word.endsWith("e") && syllables > 1) {
            syllables--;
        }
        
        return Math.max(1, syllables);
    }
    
    /**
     * Check for recent updates in document
     */
    private boolean checkForRecentUpdates(ParsedDocumentResponse document) {
        // Check metadata for date information
        Object lastModified = document.getMetadata().get("last_modified");
        Object dateModified = document.getMetadata().get("date_modified");
        Object updated = document.getMetadata().get("updated");
        
        // For now, assume documents parsed recently are updated
        if (document.getParsedAt() != null) {
            long daysSinceUpdate = (System.currentTimeMillis() - document.getParsedAt().getTime()) / (1000 * 60 * 60 * 24);
            return daysSinceUpdate <= 90; // Within 3 months
        }
        
        return false;
    }
    
    /**
     * Count suspicious links that might be broken
     */
    private int countSuspiciousLinks(ParsedDocumentResponse document) {
        int suspiciousCount = 0;
        
        for (ParsedDocumentResponse.DocumentLink link : document.getLinks()) {
            String url = link.getUrl();
            if (url != null) {
                // Simple heuristics for potentially broken links
                if (url.contains("localhost") || 
                    url.contains("127.0.0.1") ||
                    url.startsWith("file://") ||
                    url.contains("TODO") ||
                    url.contains("FIXME")) {
                    suspiciousCount++;
                }
            }
        }
        
        return suspiciousCount;
    }
    
    /**
     * Count out-of-date references
     */
    private int countOutdatedReferences(ParsedDocumentResponse document) {
        int outdatedCount = 0;
        
        String content = document.getContent().toLowerCase();
        
        // Look for old version references
        if (content.contains("java 8") || content.contains("java8")) outdatedCount++;
        if (content.contains("angular 2") || content.contains("angularjs")) outdatedCount++;
        if (content.contains("spring 4") || content.contains("spring boot 1")) outdatedCount++;
        
        // Look for old year references
        String currentYear = String.valueOf(java.time.Year.now().getValue());
        int currentYearInt = Integer.parseInt(currentYear);
        
        for (int year = 2018; year < currentYearInt - 1; year++) {
            if (content.contains(String.valueOf(year))) {
                outdatedCount++;
            }
        }
        
        return outdatedCount;
    }
    
    /**
     * Check for consistent formatting
     */
    private boolean checkConsistentFormatting(ParsedDocumentResponse document) {
        if (document.getSections().size() < 2) {
            return true; // Too few sections to assess
        }
        
        // Check if section titles follow consistent pattern
        boolean hasConsistentCapitalization = true;
        boolean firstTitleIsCapitalized = false;
        
        for (int i = 0; i < document.getSections().size(); i++) {
            String title = document.getSections().get(i).getTitle();
            if (title == null || title.isEmpty()) continue;
            
            boolean isCapitalized = Character.isUpperCase(title.charAt(0));
            
            if (i == 0) {
                firstTitleIsCapitalized = isCapitalized;
            } else {
                if (isCapitalized != firstTitleIsCapitalized) {
                    hasConsistentCapitalization = false;
                    break;
                }
            }
        }
        
        return hasConsistentCapitalization;
    }
    
    /**
     * Calculate average words per sentence
     */
    private int calculateAverageWordsPerSentence(String content) {
        if (content == null || content.trim().isEmpty()) {
            return 0;
        }
        
        String[] sentences = sentencePattern.split(content);
        if (sentences.length == 0) return 0;
        
        int totalWords = 0;
        for (String sentence : sentences) {
            String[] words = sentence.trim().split("\\s+");
            totalWords += words.length;
        }
        
        return totalWords / sentences.length;
    }
    
    /**
     * Get score range category
     */
    private String getScoreRange(double score) {
        if (score >= 90) return "Excellent (90-100)";
        if (score >= 80) return "Good (80-89)";
        if (score >= 70) return "Fair (70-79)";
        if (score >= 60) return "Poor (60-69)";
        return "Very Poor (0-59)";
    }
}