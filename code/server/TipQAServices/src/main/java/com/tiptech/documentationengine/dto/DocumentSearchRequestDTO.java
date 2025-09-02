package com.tiptech.documentationengine.dto;

import java.util.Map;
import java.util.HashMap;

/**
 * Request DTO for document search operations
 */
public class DocumentSearchRequestDTO {
    
    private String query;
    private Map<String, String> filters = new HashMap<>();
    private int offset = 0;
    private int limit = 20;
    private String sortBy = "relevance";
    private String sortOrder = "desc";
    private boolean includeSnippets = true;
    private boolean includeFacets = true;
    private long startTime = System.currentTimeMillis();
    
    public DocumentSearchRequestDTO() {}
    
    public DocumentSearchRequestDTO(String query) {
        this.query = query;
    }
    
    // Getters and Setters
    public String getQuery() { return query; }
    public void setQuery(String query) { this.query = query; }
    
    public Map<String, String> getFilters() { return filters; }
    public void setFilters(Map<String, String> filters) { this.filters = filters; }
    
    public int getOffset() { return offset; }
    public void setOffset(int offset) { this.offset = offset; }
    
    public int getLimit() { return limit; }
    public void setLimit(int limit) { this.limit = limit; }
    
    public String getSortBy() { return sortBy; }
    public void setSortBy(String sortBy) { this.sortBy = sortBy; }
    
    public String getSortOrder() { return sortOrder; }
    public void setSortOrder(String sortOrder) { this.sortOrder = sortOrder; }
    
    public boolean isIncludeSnippets() { return includeSnippets; }
    public void setIncludeSnippets(boolean includeSnippets) { this.includeSnippets = includeSnippets; }
    
    public boolean isIncludeFacets() { return includeFacets; }
    public void setIncludeFacets(boolean includeFacets) { this.includeFacets = includeFacets; }
    
    public long getStartTime() { return startTime; }
    public void setStartTime(long startTime) { this.startTime = startTime; }
    
    // Helper methods
    public void addFilter(String key, String value) {
        this.filters.put(key, value);
    }
    
    public String getFilter(String key) {
        return this.filters.get(key);
    }
    
    public boolean hasFilter(String key) {
        return this.filters.containsKey(key);
    }
}