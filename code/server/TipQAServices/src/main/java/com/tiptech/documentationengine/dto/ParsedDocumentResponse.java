package com.tiptech.documentationengine.dto;

import java.util.*;

/**
 * Response DTO for parsed document information
 */
public class ParsedDocumentResponse {
    
    private String documentId;
    private String sourceUrl;
    private String sourceType;
    private String title;
    private String content;
    private Map<String, Object> metadata = new HashMap<>();
    private List<DocumentSection> sections = new ArrayList<>();
    private List<String> tags = new ArrayList<>();
    private DocumentQualityMetrics qualityMetrics;
    private boolean success = false;
    private String errorMessage;
    private Date parsedAt;
    private String version;
    private List<DocumentLink> links = new ArrayList<>();
    private List<CodeSnippet> codeSnippets = new ArrayList<>();
    
    public ParsedDocumentResponse() {
        this.parsedAt = new Date();
    }
    
    // Getters and Setters
    public String getDocumentId() { return documentId; }
    public void setDocumentId(String documentId) { this.documentId = documentId; }
    
    public String getSourceUrl() { return sourceUrl; }
    public void setSourceUrl(String sourceUrl) { this.sourceUrl = sourceUrl; }
    
    public String getSourceType() { return sourceType; }
    public void setSourceType(String sourceType) { this.sourceType = sourceType; }
    
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
    
    public Map<String, Object> getMetadata() { return metadata; }
    public void setMetadata(Map<String, Object> metadata) { this.metadata = metadata; }
    
    public List<DocumentSection> getSections() { return sections; }
    public void setSections(List<DocumentSection> sections) { this.sections = sections; }
    
    public List<String> getTags() { return tags; }
    public void setTags(List<String> tags) { this.tags = tags; }
    
    public DocumentQualityMetrics getQualityMetrics() { return qualityMetrics; }
    public void setQualityMetrics(DocumentQualityMetrics qualityMetrics) { this.qualityMetrics = qualityMetrics; }
    
    public boolean isSuccess() { return success; }
    public void setSuccess(boolean success) { this.success = success; }
    
    public String getErrorMessage() { return errorMessage; }
    public void setErrorMessage(String errorMessage) { this.errorMessage = errorMessage; }
    
    public Date getParsedAt() { return parsedAt; }
    public void setParsedAt(Date parsedAt) { this.parsedAt = parsedAt; }
    
    public String getVersion() { return version; }
    public void setVersion(String version) { this.version = version; }
    
    public List<DocumentLink> getLinks() { return links; }
    public void setLinks(List<DocumentLink> links) { this.links = links; }
    
    public List<CodeSnippet> getCodeSnippets() { return codeSnippets; }
    public void setCodeSnippets(List<CodeSnippet> codeSnippets) { this.codeSnippets = codeSnippets; }
    
    // Helper methods
    public void addMetadata(String key, Object value) {
        this.metadata.put(key, value);
    }
    
    public Object getMetadata(String key) {
        return this.metadata.get(key);
    }
    
    public void addTag(String tag) {
        if (!this.tags.contains(tag)) {
            this.tags.add(tag);
        }
    }
    
    public void addSection(DocumentSection section) {
        this.sections.add(section);
    }
    
    public void addLink(DocumentLink link) {
        this.links.add(link);
    }
    
    public void addCodeSnippet(CodeSnippet snippet) {
        this.codeSnippets.add(snippet);
    }
    
    /**
     * Document section representation
     */
    public static class DocumentSection {
        private String id;
        private String title;
        private String content;
        private int level;
        private int order;
        
        public DocumentSection() {}
        
        public DocumentSection(String title, String content, int level) {
            this.title = title;
            this.content = content;
            this.level = level;
        }
        
        // Getters and Setters
        public String getId() { return id; }
        public void setId(String id) { this.id = id; }
        
        public String getTitle() { return title; }
        public void setTitle(String title) { this.title = title; }
        
        public String getContent() { return content; }
        public void setContent(String content) { this.content = content; }
        
        public int getLevel() { return level; }
        public void setLevel(int level) { this.level = level; }
        
        public int getOrder() { return order; }
        public void setOrder(int order) { this.order = order; }
    }
    
    /**
     * Document link representation
     */
    public static class DocumentLink {
        private String url;
        private String title;
        private LinkType type;
        
        public enum LinkType {
            INTERNAL,
            EXTERNAL,
            CODE_REFERENCE,
            API_REFERENCE
        }
        
        public DocumentLink() {}
        
        public DocumentLink(String url, String title, LinkType type) {
            this.url = url;
            this.title = title;
            this.type = type;
        }
        
        // Getters and Setters
        public String getUrl() { return url; }
        public void setUrl(String url) { this.url = url; }
        
        public String getTitle() { return title; }
        public void setTitle(String title) { this.title = title; }
        
        public LinkType getType() { return type; }
        public void setType(LinkType type) { this.type = type; }
    }
    
    /**
     * Code snippet representation
     */
    public static class CodeSnippet {
        private String language;
        private String code;
        private String title;
        private boolean validated = false;
        
        public CodeSnippet() {}
        
        public CodeSnippet(String language, String code) {
            this.language = language;
            this.code = code;
        }
        
        // Getters and Setters
        public String getLanguage() { return language; }
        public void setLanguage(String language) { this.language = language; }
        
        public String getCode() { return code; }
        public void setCode(String code) { this.code = code; }
        
        public String getTitle() { return title; }
        public void setTitle(String title) { this.title = title; }
        
        public boolean isValidated() { return validated; }
        public void setValidated(boolean validated) { this.validated = validated; }
    }
}