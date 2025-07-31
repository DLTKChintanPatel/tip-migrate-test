package com.tiptech.tipqadatamodel.conflictresolution.dto;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

/**
 * Context object containing all information needed for conflict resolution
 */
public class ConflictContext {
    private String ncId;
    private String userId;
    private Map<String, Object> baseVersion;
    private List<Map<String, Object>> conflictingVersions;
    private List<String> userIds;
    private List<LocalDateTime> timestamps;
    private Map<String, Object> metadata;
    
    public ConflictContext(String ncId, String userId, Map<String, Object> baseVersion,
                          List<Map<String, Object>> conflictingVersions) {
        this.ncId = ncId;
        this.userId = userId;
        this.baseVersion = baseVersion;
        this.conflictingVersions = conflictingVersions;
    }
    
    // Getters and setters
    public String getNcId() { return ncId; }
    public void setNcId(String ncId) { this.ncId = ncId; }
    
    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }
    
    public Map<String, Object> getBaseVersion() { return baseVersion; }
    public void setBaseVersion(Map<String, Object> baseVersion) { this.baseVersion = baseVersion; }
    
    public List<Map<String, Object>> getConflictingVersions() { return conflictingVersions; }
    public void setConflictingVersions(List<Map<String, Object>> conflictingVersions) { 
        this.conflictingVersions = conflictingVersions; 
    }
    
    public List<String> getUserIds() { return userIds; }
    public void setUserIds(List<String> userIds) { this.userIds = userIds; }
    
    public List<LocalDateTime> getTimestamps() { return timestamps; }
    public void setTimestamps(List<LocalDateTime> timestamps) { this.timestamps = timestamps; }
    
    public Map<String, Object> getMetadata() { return metadata; }
    public void setMetadata(Map<String, Object> metadata) { this.metadata = metadata; }
}