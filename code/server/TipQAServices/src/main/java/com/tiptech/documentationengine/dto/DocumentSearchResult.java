package com.tiptech.documentationengine.dto;

import java.util.*;

/**
 * Individual search result item
 */
public class DocumentSearchResult {
    
    private String documentId;
    private String title;
    private String content; // snippet
    private String sourceUrl;
    private String sourceType;
    private List<String> tags = new ArrayList<>();
    private double relevanceScore = 0.0;
    private double qualityScore = 0.0;
    private Date lastModified;
    private Map<String, String> highlights = new HashMap<>();
    
    public DocumentSearchResult() {}
    
    // Getters and Setters
    public String getDocumentId() { return documentId; }
    public void setDocumentId(String documentId) { this.documentId = documentId; }
    
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
    
    public String getSourceUrl() { return sourceUrl; }
    public void setSourceUrl(String sourceUrl) { this.sourceUrl = sourceUrl; }
    
    public String getSourceType() { return sourceType; }
    public void setSourceType(String sourceType) { this.sourceType = sourceType; }
    
    public List<String> getTags() { return tags; }
    public void setTags(List<String> tags) { this.tags = tags; }
    
    public double getRelevanceScore() { return relevanceScore; }
    public void setRelevanceScore(double relevanceScore) { this.relevanceScore = relevanceScore; }
    
    public double getQualityScore() { return qualityScore; }
    public void setQualityScore(double qualityScore) { this.qualityScore = qualityScore; }
    
    public Date getLastModified() { return lastModified; }
    public void setLastModified(Date lastModified) { this.lastModified = lastModified; }
    
    public Map<String, String> getHighlights() { return highlights; }
    public void setHighlights(Map<String, String> highlights) { this.highlights = highlights; }
    
    // Helper methods
    public void addTag(String tag) {
        if (!this.tags.contains(tag)) {
            this.tags.add(tag);
        }
    }
    
    public void addHighlight(String field, String highlightedText) {
        this.highlights.put(field, highlightedText);
    }
}