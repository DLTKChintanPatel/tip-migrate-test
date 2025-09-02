package com.tiptech.documentationengine.dto;

import java.util.List;
import java.util.ArrayList;

/**
 * Request DTO for parsing multiple document sources
 */
public class DocumentSourceRequestDTO {
    
    private List<DocumentSourceDTO> sources = new ArrayList<>();
    private boolean async = false;
    private String requestId;
    
    public DocumentSourceRequestDTO() {}
    
    public DocumentSourceRequestDTO(List<DocumentSourceDTO> sources) {
        this.sources = sources;
    }
    
    // Getters and Setters
    public List<DocumentSourceDTO> getSources() { return sources; }
    public void setSources(List<DocumentSourceDTO> sources) { this.sources = sources; }
    
    public boolean isAsync() { return async; }
    public void setAsync(boolean async) { this.async = async; }
    
    public String getRequestId() { return requestId; }
    public void setRequestId(String requestId) { this.requestId = requestId; }
    
    // Helper methods
    public void addSource(DocumentSourceDTO source) {
        this.sources.add(source);
    }
    
    public int getSourceCount() {
        return sources.size();
    }
}