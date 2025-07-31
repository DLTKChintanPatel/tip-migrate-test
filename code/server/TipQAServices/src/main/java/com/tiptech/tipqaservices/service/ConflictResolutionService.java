package com.tiptech.tipqaservices.service;

import com.tiptech.tipqaservices.dto.SyncMessageDTO;
import java.util.List;
import java.util.Map;

public interface ConflictResolutionService {
    
    /**
     * Detect conflicts between concurrent updates
     */
    ConflictDetectionResult detectConflict(SyncMessageDTO incomingMessage, SyncMessageDTO existingMessage);
    
    /**
     * Resolve conflict using specified strategy
     */
    ConflictResolutionResult resolveConflict(SyncMessageDTO message1, SyncMessageDTO message2, 
                                           SyncMessageDTO.ConflictResolutionStrategy strategy);
    
    /**
     * Merge conflicting changes intelligently
     */
    SyncMessageDTO mergeChanges(SyncMessageDTO baseMessage, SyncMessageDTO message1, SyncMessageDTO message2);
    
    /**
     * Validate version consistency
     */
    boolean validateVersionConsistency(SyncMessageDTO message, Long currentVersion);
    
    /**
     * Handle optimistic locking conflicts
     */
    ConflictResolutionResult handleOptimisticLockConflict(SyncMessageDTO message, Long currentVersion);
    
    /**
     * Handle concurrent save conflicts
     */
    ConflictResolutionResult handleConcurrentSaveConflict(List<SyncMessageDTO> conflictingMessages);
    
    /**
     * Generate conflict resolution options for user decision
     */
    List<ConflictResolutionOption> generateResolutionOptions(SyncMessageDTO message1, SyncMessageDTO message2);
    
    /**
     * Apply user-selected conflict resolution
     */
    SyncMessageDTO applyUserResolution(List<SyncMessageDTO> conflictingMessages, ConflictResolutionChoice userChoice);
    
    /**
     * Check for field-level conflicts
     */
    Map<String, FieldConflict> detectFieldConflicts(Map<String, Object> data1, Map<String, Object> data2);
    
    /**
     * Resolve field-level conflicts
     */
    Map<String, Object> resolveFieldConflicts(Map<String, FieldConflict> fieldConflicts, 
                                             SyncMessageDTO.ConflictResolutionStrategy strategy);
    
    /**
     * Get conflict history for a record
     */
    List<ConflictRecord> getConflictHistory(String recordId, String recordType);
    
    /**
     * Log conflict for audit and analysis
     */
    void logConflict(ConflictDetectionResult conflict, ConflictResolutionResult resolution);
    
    /**
     * Get conflict statistics
     */
    ConflictStatistics getConflictStatistics();
    
    /**
     * Clean up old conflict records
     */
    void cleanupOldConflictRecords();
    
    /**
     * Check if automatic resolution is possible
     */
    boolean canAutoResolve(ConflictDetectionResult conflict);
    
    /**
     * Get recommended resolution strategy
     */
    SyncMessageDTO.ConflictResolutionStrategy getRecommendedStrategy(ConflictDetectionResult conflict);
    
    // Inner classes and enums
    public static class ConflictDetectionResult {
        private boolean hasConflict;
        private ConflictType conflictType;
        private List<String> conflictingFields;
        private SyncMessageDTO message1;
        private SyncMessageDTO message2;
        private String description;
        private ConflictSeverity severity;
        
        // Getters and Setters
        public boolean isHasConflict() { return hasConflict; }
        public void setHasConflict(boolean hasConflict) { this.hasConflict = hasConflict; }
        
        public ConflictType getConflictType() { return conflictType; }
        public void setConflictType(ConflictType conflictType) { this.conflictType = conflictType; }
        
        public List<String> getConflictingFields() { return conflictingFields; }
        public void setConflictingFields(List<String> conflictingFields) { this.conflictingFields = conflictingFields; }
        
        public SyncMessageDTO getMessage1() { return message1; }
        public void setMessage1(SyncMessageDTO message1) { this.message1 = message1; }
        
        public SyncMessageDTO getMessage2() { return message2; }
        public void setMessage2(SyncMessageDTO message2) { this.message2 = message2; }
        
        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }
        
        public ConflictSeverity getSeverity() { return severity; }
        public void setSeverity(ConflictSeverity severity) { this.severity = severity; }
    }
    
    public static class ConflictResolutionResult {
        private boolean resolved;
        private SyncMessageDTO resolvedMessage;
        private SyncMessageDTO.ConflictResolutionStrategy strategyUsed;
        private List<String> affectedUsers;
        private String resolutionDescription;
        private boolean requiresUserInput;
        
        // Getters and Setters
        public boolean isResolved() { return resolved; }
        public void setResolved(boolean resolved) { this.resolved = resolved; }
        
        public SyncMessageDTO getResolvedMessage() { return resolvedMessage; }
        public void setResolvedMessage(SyncMessageDTO resolvedMessage) { this.resolvedMessage = resolvedMessage; }
        
        public SyncMessageDTO.ConflictResolutionStrategy getStrategyUsed() { return strategyUsed; }
        public void setStrategyUsed(SyncMessageDTO.ConflictResolutionStrategy strategyUsed) { this.strategyUsed = strategyUsed; }
        
        public List<String> getAffectedUsers() { return affectedUsers; }
        public void setAffectedUsers(List<String> affectedUsers) { this.affectedUsers = affectedUsers; }
        
        public String getResolutionDescription() { return resolutionDescription; }
        public void setResolutionDescription(String resolutionDescription) { this.resolutionDescription = resolutionDescription; }
        
        public boolean isRequiresUserInput() { return requiresUserInput; }
        public void setRequiresUserInput(boolean requiresUserInput) { this.requiresUserInput = requiresUserInput; }
    }
    
    public static class ConflictResolutionOption {
        private String id;
        private String description;
        private SyncMessageDTO.ConflictResolutionStrategy strategy;
        private Map<String, Object> previewData;
        private double confidenceScore;
        
        // Getters and Setters
        public String getId() { return id; }
        public void setId(String id) { this.id = id; }
        
        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }
        
        public SyncMessageDTO.ConflictResolutionStrategy getStrategy() { return strategy; }
        public void setStrategy(SyncMessageDTO.ConflictResolutionStrategy strategy) { this.strategy = strategy; }
        
        public Map<String, Object> getPreviewData() { return previewData; }
        public void setPreviewData(Map<String, Object> previewData) { this.previewData = previewData; }
        
        public double getConfidenceScore() { return confidenceScore; }
        public void setConfidenceScore(double confidenceScore) { this.confidenceScore = confidenceScore; }
    }
    
    public static class ConflictResolutionChoice {
        private String optionId;
        private String userId;
        private Map<String, Object> customData;
        private String reason;
        
        // Getters and Setters
        public String getOptionId() { return optionId; }
        public void setOptionId(String optionId) { this.optionId = optionId; }
        
        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        
        public Map<String, Object> getCustomData() { return customData; }
        public void setCustomData(Map<String, Object> customData) { this.customData = customData; }
        
        public String getReason() { return reason; }
        public void setReason(String reason) { this.reason = reason; }
    }
    
    public static class FieldConflict {
        private String fieldName;
        private Object value1;
        private Object value2;
        private ConflictType conflictType;
        private boolean canAutoResolve;
        
        // Getters and Setters
        public String getFieldName() { return fieldName; }
        public void setFieldName(String fieldName) { this.fieldName = fieldName; }
        
        public Object getValue1() { return value1; }
        public void setValue1(Object value1) { this.value1 = value1; }
        
        public Object getValue2() { return value2; }
        public void setValue2(Object value2) { this.value2 = value2; }
        
        public ConflictType getConflictType() { return conflictType; }
        public void setConflictType(ConflictType conflictType) { this.conflictType = conflictType; }
        
        public boolean isCanAutoResolve() { return canAutoResolve; }
        public void setCanAutoResolve(boolean canAutoResolve) { this.canAutoResolve = canAutoResolve; }
    }
    
    public static class ConflictRecord {
        private String conflictId;
        private String recordId;
        private String recordType;
        private ConflictType conflictType;
        private String resolution;
        private List<String> involvedUsers;
        private String timestamp;
        
        // Getters and Setters
        public String getConflictId() { return conflictId; }
        public void setConflictId(String conflictId) { this.conflictId = conflictId; }
        
        public String getRecordId() { return recordId; }
        public void setRecordId(String recordId) { this.recordId = recordId; }
        
        public String getRecordType() { return recordType; }
        public void setRecordType(String recordType) { this.recordType = recordType; }
        
        public ConflictType getConflictType() { return conflictType; }
        public void setConflictType(ConflictType conflictType) { this.conflictType = conflictType; }
        
        public String getResolution() { return resolution; }
        public void setResolution(String resolution) { this.resolution = resolution; }
        
        public List<String> getInvolvedUsers() { return involvedUsers; }
        public void setInvolvedUsers(List<String> involvedUsers) { this.involvedUsers = involvedUsers; }
        
        public String getTimestamp() { return timestamp; }
        public void setTimestamp(String timestamp) { this.timestamp = timestamp; }
    }
    
    public static class ConflictStatistics {
        private long totalConflicts;
        private long resolvedConflicts;
        private long pendingConflicts;
        private Map<ConflictType, Long> conflictsByType;
        private Map<String, Long> conflictsByStrategy;
        private double averageResolutionTime;
        
        // Getters and Setters
        public long getTotalConflicts() { return totalConflicts; }
        public void setTotalConflicts(long totalConflicts) { this.totalConflicts = totalConflicts; }
        
        public long getResolvedConflicts() { return resolvedConflicts; }
        public void setResolvedConflicts(long resolvedConflicts) { this.resolvedConflicts = resolvedConflicts; }
        
        public long getPendingConflicts() { return pendingConflicts; }
        public void setPendingConflicts(long pendingConflicts) { this.pendingConflicts = pendingConflicts; }
        
        public Map<ConflictType, Long> getConflictsByType() { return conflictsByType; }
        public void setConflictsByType(Map<ConflictType, Long> conflictsByType) { this.conflictsByType = conflictsByType; }
        
        public Map<String, Long> getConflictsByStrategy() { return conflictsByStrategy; }
        public void setConflictsByStrategy(Map<String, Long> conflictsByStrategy) { this.conflictsByStrategy = conflictsByStrategy; }
        
        public double getAverageResolutionTime() { return averageResolutionTime; }
        public void setAverageResolutionTime(double averageResolutionTime) { this.averageResolutionTime = averageResolutionTime; }
    }
    
    public enum ConflictType {
        VERSION_CONFLICT,
        CONCURRENT_UPDATE,
        FIELD_CONFLICT,
        OPTIMISTIC_LOCK_FAILURE,
        DELETION_CONFLICT,
        PERMISSION_CONFLICT,
        BUSINESS_RULE_CONFLICT
    }
    
    public enum ConflictSeverity {
        LOW,
        MEDIUM,
        HIGH,
        CRITICAL
    }
}