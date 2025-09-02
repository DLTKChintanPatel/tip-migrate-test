package com.tiptech.documentationengine.dto;

import java.util.Map;
import java.util.HashMap;

/**
 * Data Transfer Object for document source configuration
 */
public class DocumentSourceDTO {
    
    private String id;
    private String url;
    private DocumentSourceType type;
    private String title;
    private Map<String, String> credentials = new HashMap<>();
    private Map<String, Object> configuration = new HashMap<>();
    private boolean enabled = true;
    private String businessUnit;
    
    public enum DocumentSourceType {
        CONFLUENCE,
        NOTION,
        MARKDOWN,
        API_SPEC
    }
    
    public DocumentSourceDTO() {}
    
    public DocumentSourceDTO(String id, String url, DocumentSourceType type) {
        this.id = id;
        this.url = url;
        this.type = type;
    }
    
    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    
    public String getUrl() { return url; }
    public void setUrl(String url) { this.url = url; }
    
    public DocumentSourceType getType() { return type; }
    public void setType(DocumentSourceType type) { this.type = type; }
    
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    
    public Map<String, String> getCredentials() { return credentials; }
    public void setCredentials(Map<String, String> credentials) { this.credentials = credentials; }
    
    public Map<String, Object> getConfiguration() { return configuration; }
    public void setConfiguration(Map<String, Object> configuration) { this.configuration = configuration; }
    
    public boolean isEnabled() { return enabled; }
    public void setEnabled(boolean enabled) { this.enabled = enabled; }
    
    public String getBusinessUnit() { return businessUnit; }
    public void setBusinessUnit(String businessUnit) { this.businessUnit = businessUnit; }
    
    // Helper methods for configuration
    public void addCredential(String key, String value) {
        this.credentials.put(key, value);
    }
    
    public String getCredential(String key) {
        return this.credentials.get(key);
    }
    
    public void addConfiguration(String key, Object value) {
        this.configuration.put(key, value);
    }
    
    public Object getConfiguration(String key) {
        return this.configuration.get(key);
    }
    
    @Override
    public String toString() {
        return String.format("DocumentSource{id='%s', url='%s', type=%s, title='%s', enabled=%s}", 
                           id, url, type, title, enabled);
    }
}