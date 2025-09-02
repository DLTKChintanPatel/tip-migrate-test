package com.tiptech.documentationengine.dto;

import java.util.List;
import java.util.ArrayList;
import java.util.Date;

/**
 * Response DTO for collection of parsed documents
 */
public class ParsedDocumentCollectionResponse {
    
    private List<ParsedDocumentResponse> documents = new ArrayList<>();
    private int totalCount = 0;
    private int successCount = 0;
    private int errorCount = 0;
    private String errorMessage;
    private Date processedAt = new Date();
    private long processingTime = 0; // milliseconds
    
    public ParsedDocumentCollectionResponse() {}
    
    // Getters and Setters
    public List<ParsedDocumentResponse> getDocuments() { return documents; }
    public void setDocuments(List<ParsedDocumentResponse> documents) { this.documents = documents; }
    
    public int getTotalCount() { return totalCount; }
    public void setTotalCount(int totalCount) { this.totalCount = totalCount; }
    
    public int getSuccessCount() { return successCount; }
    public void setSuccessCount(int successCount) { this.successCount = successCount; }
    
    public int getErrorCount() { return errorCount; }
    public void setErrorCount(int errorCount) { this.errorCount = errorCount; }
    
    public String getErrorMessage() { return errorMessage; }
    public void setErrorMessage(String errorMessage) { this.errorMessage = errorMessage; }
    
    public Date getProcessedAt() { return processedAt; }
    public void setProcessedAt(Date processedAt) { this.processedAt = processedAt; }
    
    public long getProcessingTime() { return processingTime; }
    public void setProcessingTime(long processingTime) { this.processingTime = processingTime; }
    
    // Helper methods
    public void addDocument(ParsedDocumentResponse document) {
        this.documents.add(document);
        this.totalCount++;
        if (document.isSuccess()) {
            this.successCount++;
        } else {
            this.errorCount++;
        }
    }
    
    public boolean hasErrors() {
        return errorCount > 0;
    }
    
    public boolean hasSuccesses() {
        return successCount > 0;
    }
    
    public double getSuccessRate() {
        return totalCount > 0 ? (double) successCount / totalCount : 0.0;
    }
}