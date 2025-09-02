package com.tiptech.documentationengine.dto;

import java.util.*;

/**
 * Response DTO for document search operations
 */
public class DocumentSearchResponse {
    
    private List<DocumentSearchResult> results = new ArrayList<>();
    private int totalCount = 0;
    private int offset = 0;
    private int limit = 20;
    private String query;
    private long searchTime = 0; // milliseconds
    private Map<String, Map<String, Integer>> facets = new HashMap<>();
    private String errorMessage;
    private List<String> suggestions = new ArrayList<>();
    
    public DocumentSearchResponse() {}
    
    // Getters and Setters
    public List<DocumentSearchResult> getResults() { return results; }
    public void setResults(List<DocumentSearchResult> results) { this.results = results; }
    
    public int getTotalCount() { return totalCount; }
    public void setTotalCount(int totalCount) { this.totalCount = totalCount; }
    
    public int getOffset() { return offset; }
    public void setOffset(int offset) { this.offset = offset; }
    
    public int getLimit() { return limit; }
    public void setLimit(int limit) { this.limit = limit; }
    
    public String getQuery() { return query; }
    public void setQuery(String query) { this.query = query; }
    
    public long getSearchTime() { return searchTime; }
    public void setSearchTime(long searchTime) { this.searchTime = searchTime; }
    
    public Map<String, Map<String, Integer>> getFacets() { return facets; }
    public void setFacets(Map<String, Map<String, Integer>> facets) { this.facets = facets; }
    
    public String getErrorMessage() { return errorMessage; }
    public void setErrorMessage(String errorMessage) { this.errorMessage = errorMessage; }
    
    public List<String> getSuggestions() { return suggestions; }
    public void setSuggestions(List<String> suggestions) { this.suggestions = suggestions; }
    
    // Helper methods
    public void addResult(DocumentSearchResult result) {
        this.results.add(result);
    }
    
    public void addFacet(String facetName, Map<String, Integer> facetValues) {
        this.facets.put(facetName, facetValues);
    }
    
    public void addSuggestion(String suggestion) {
        this.suggestions.add(suggestion);
    }
    
    public boolean hasResults() {
        return !results.isEmpty();
    }
    
    public boolean hasError() {
        return errorMessage != null && !errorMessage.isEmpty();
    }
    
    public int getPageNumber() {
        return (offset / limit) + 1;
    }
    
    public int getTotalPages() {
        return (int) Math.ceil((double) totalCount / limit);
    }
}