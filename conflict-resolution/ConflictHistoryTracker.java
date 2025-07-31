package com.tiptech.tipqadatamodel.conflictresolution;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 * Conflict History Tracker and Audit Trail System
 * 
 * Provides comprehensive tracking and auditing of all conflict resolution activities.
 * Records detailed history of conflicts, resolution decisions, user actions, and outcomes.
 * 
 * Features:
 * - Complete audit trail of all conflict resolution activities
 * - Detailed conflict resolution history with user decisions
 * - Performance metrics and analytics
 * - Rollback support with historical data
 * - Compliance reporting and forensic analysis
 * - Integration with existing NC audit systems
 */
public class ConflictHistoryTracker {
    
    private static final Logger logger = LogManager.getLogger(ConflictHistoryTracker.class);
    
    private final ConflictHistoryDAO historyDAO;
    private final AuditEventPublisher auditPublisher;
    private final Map<String, ConflictResolutionHistory> activeHistories;
    
    public ConflictHistoryTracker() {
        this.historyDAO = new ConflictHistoryDAO();
        this.auditPublisher = new AuditEventPublisher();
        this.activeHistories = new HashMap<>();
    }
    
    /**
     * Records the start of a conflict resolution process
     */
    public String startConflictResolution(ConflictContext context, ConflictDetectionResult detectionResult) {
        String historyId = UUID.randomUUID().toString();
        
        ConflictResolutionHistory history = new ConflictResolutionHistory(
            historyId,
            context.getNcId(),
            context.getUserId(),
            LocalDateTime.now(),
            ConflictResolutionStatus.IN_PROGRESS
        );
        
        // Record initial conflict detection
        ConflictHistoryEntry initialEntry = new ConflictHistoryEntry(
            UUID.randomUUID().toString(),
            historyId,
            ConflictHistoryEventType.CONFLICT_DETECTED,
            "Conflicts detected in " + detectionResult.getConflicts().size() + " fields",
            context.getUserId(),
            LocalDateTime.now(),
            createConflictDetectionMetadata(detectionResult)
        );
        
        history.addHistoryEntry(initialEntry);
        activeHistories.put(historyId, history);
        
        // Persist to database
        historyDAO.saveConflictHistory(history);
        
        // Publish audit event
        auditPublisher.publishConflictDetected(context, detectionResult);
        
        logger.info("Started conflict resolution tracking - History ID: {} for NC: {}", historyId, context.getNcId());
        return historyId;
    }
    
    /**
     * Records the completion of conflict resolution
     */
    public void recordResolution(ConflictContext context, ConflictResolutionResult result, 
                               ConflictResolutionType resolutionType) {
        String historyId = findHistoryId(context.getNcId(), context.getUserId());
        
        if (historyId != null) {
            recordResolution(historyId, context, result, resolutionType);
        } else {
            // Create new history entry for late-binding scenarios
            historyId = startConflictResolution(context, createDetectionResultFromResolution(result));
            recordResolution(historyId, context, result, resolutionType);
        }
    }
    
    /**
     * Records conflict resolution with specific history ID
     */
    public void recordResolution(String historyId, ConflictContext context, ConflictResolutionResult result, 
                               ConflictResolutionType resolutionType) {
        ConflictResolutionHistory history = activeHistories.get(historyId);
        if (history == null) {
            history = historyDAO.getConflictHistory(historyId);
            if (history == null) {
                logger.warn("No history found for ID: {} - creating new entry", historyId);
                return;
            }
        }
        
        // Record resolution completion
        ConflictHistoryEntry resolutionEntry = new ConflictHistoryEntry(
            UUID.randomUUID().toString(),
            historyId,
            ConflictHistoryEventType.RESOLUTION_COMPLETED,
            "Conflict resolution completed - Type: " + resolutionType,
            context.getUserId(),
            LocalDateTime.now(),
            createResolutionMetadata(result, resolutionType)
        );
        
        history.addHistoryEntry(resolutionEntry);
        history.setStatus(result.isFullyResolved() ? 
                         ConflictResolutionStatus.RESOLVED : ConflictResolutionStatus.PARTIALLY_RESOLVED);
        history.setCompletedAt(LocalDateTime.now());
        history.setResolutionType(resolutionType);
        
        // Persist updates
        historyDAO.updateConflictHistory(history);
        
        // Publish audit event
        auditPublisher.publishConflictResolved(context, result, resolutionType);
        
        if (result.isFullyResolved()) {
            activeHistories.remove(historyId);
        }
        
        logger.info("Recorded conflict resolution - History ID: {} for NC: {} - Type: {}", 
                   historyId, context.getNcId(), resolutionType);
    }
    
    /**
     * Records user decision during manual resolution
     */
    public void recordUserDecision(String historyId, String fieldName, FieldResolutionDecision decision, 
                                 String userId) {
        ConflictResolutionHistory history = getOrLoadHistory(historyId);
        if (history == null) return;
        
        ConflictHistoryEntry decisionEntry = new ConflictHistoryEntry(
            UUID.randomUUID().toString(),
            historyId,
            ConflictHistoryEventType.USER_DECISION,
            "User decision for field: " + fieldName,
            userId,
            LocalDateTime.now(),
            createUserDecisionMetadata(fieldName, decision)
        );
        
        history.addHistoryEntry(decisionEntry);
        historyDAO.updateConflictHistory(history);
        
        // Publish audit event
        auditPublisher.publishUserDecision(historyId, fieldName, decision, userId);
        
        logger.debug("Recorded user decision - History ID: {} Field: {} User: {}", 
                    historyId, fieldName, userId);
    }
    
    /**
     * Records automatic resolution attempt
     */
    public void recordAutomaticResolution(String historyId, Map<String, Object> resolvedFields, 
                                        Map<String, FieldConflict> unresolvedConflicts) {
        ConflictResolutionHistory history = getOrLoadHistory(historyId);
        if (history == null) return;
        
        ConflictHistoryEntry autoEntry = new ConflictHistoryEntry(
            UUID.randomUUID().toString(),
            historyId,
            ConflictHistoryEventType.AUTOMATIC_RESOLUTION,
            "Automatic resolution: " + resolvedFields.size() + " fields resolved, " + 
            unresolvedConflicts.size() + " require manual intervention",
            "SYSTEM",
            LocalDateTime.now(),
            createAutomaticResolutionMetadata(resolvedFields, unresolvedConflicts)
        );
        
        history.addHistoryEntry(autoEntry);
        historyDAO.updateConflictHistory(history);
        
        logger.debug("Recorded automatic resolution - History ID: {} - {} fields resolved", 
                    historyId, resolvedFields.size());
    }
    
    /**
     * Records rollback operation
     */
    public void recordRollback(String historyId, String reason, String userId, Map<String, Object> rollbackData) {
        ConflictResolutionHistory history = getOrLoadHistory(historyId);
        if (history == null) return;
        
        ConflictHistoryEntry rollbackEntry = new ConflictHistoryEntry(
            UUID.randomUUID().toString(),
            historyId,
            ConflictHistoryEventType.ROLLBACK,
            "Rollback performed: " + reason,
            userId,
            LocalDateTime.now(),
            createRollbackMetadata(reason, rollbackData)
        );
        
        history.addHistoryEntry(rollbackEntry);
        history.setStatus(ConflictResolutionStatus.ROLLED_BACK);
        historyDAO.updateConflictHistory(history);
        
        // Publish audit event
        auditPublisher.publishRollback(historyId, reason, userId);
        
        logger.info("Recorded rollback - History ID: {} Reason: {} User: {}", historyId, reason, userId);
    }
    
    /**
     * Records error during conflict resolution
     */
    public void recordError(String historyId, String errorMessage, Exception exception, String userId) {
        ConflictResolutionHistory history = getOrLoadHistory(historyId);
        if (history == null) return;
        
        ConflictHistoryEntry errorEntry = new ConflictHistoryEntry(
            UUID.randomUUID().toString(),
            historyId,
            ConflictHistoryEventType.ERROR,
            "Error occurred: " + errorMessage,
            userId,
            LocalDateTime.now(),
            createErrorMetadata(errorMessage, exception)
        );
        
        history.addHistoryEntry(errorEntry);
        history.setStatus(ConflictResolutionStatus.ERROR);
        historyDAO.updateConflictHistory(history);
        
        logger.error("Recorded error - History ID: {} Error: {}", historyId, errorMessage, exception);
    }
    
    /**
     * Gets complete history for a conflict resolution session
     */
    public ConflictResolutionHistory getConflictHistory(String historyId) {
        ConflictResolutionHistory history = activeHistories.get(historyId);
        if (history == null) {
            history = historyDAO.getConflictHistory(historyId);
        }
        return history;
    }
    
    /**
     * Gets all conflict resolution history for an NC
     */
    public List<ConflictResolutionHistory> getNCConflictHistory(String ncId) {
        return historyDAO.getConflictHistoryByNcId(ncId);
    }
    
    /**
     * Gets conflict resolution history for a user
     */
    public List<ConflictResolutionHistory> getUserConflictHistory(String userId, LocalDateTime fromDate, 
                                                                LocalDateTime toDate) {
        return historyDAO.getConflictHistoryByUser(userId, fromDate, toDate);
    }
    
    /**
     * Gets conflict resolution statistics
     */
    public ConflictResolutionStatistics getStatistics(LocalDateTime fromDate, LocalDateTime toDate) {
        List<ConflictResolutionHistory> histories = historyDAO.getConflictHistoryByDateRange(fromDate, toDate);
        
        ConflictResolutionStatistics stats = new ConflictResolutionStatistics();
        stats.setTotalConflicts(histories.size());
        
        Map<ConflictResolutionType, Long> resolutionTypeCounts = histories.stream()
            .filter(h -> h.getResolutionType() != null)
            .collect(Collectors.groupingBy(
                ConflictResolutionHistory::getResolutionType,
                Collectors.counting()
            ));
        
        stats.setAutomaticResolutions(resolutionTypeCounts.getOrDefault(ConflictResolutionType.AUTOMATIC, 0L));
        stats.setManualResolutions(resolutionTypeCounts.getOrDefault(ConflictResolutionType.MANUAL, 0L));
        stats.setRollbacks(resolutionTypeCounts.getOrDefault(ConflictResolutionType.ROLLBACK, 0L));
        
        // Calculate average resolution time
        double avgResolutionTime = histories.stream()
            .filter(h -> h.getStartedAt() != null && h.getCompletedAt() != null)
            .mapToLong(h -> java.time.Duration.between(h.getStartedAt(), h.getCompletedAt()).toMinutes())
            .average()
            .orElse(0.0);
        stats.setAverageResolutionTimeMinutes(avgResolutionTime);
        
        // Top conflict fields
        Map<String, Long> fieldConflictCounts = new HashMap<>();
        for (ConflictResolutionHistory history : histories) {
            for (ConflictHistoryEntry entry : history.getHistoryEntries()) {
                if (entry.getEventType() == ConflictHistoryEventType.CONFLICT_DETECTED) {
                    Map<String, Object> metadata = entry.getMetadata();
                    if (metadata.containsKey("conflictFields")) {
                        @SuppressWarnings("unchecked")
                        List<String> fields = (List<String>) metadata.get("conflictFields");
                        for (String field : fields) {
                            fieldConflictCounts.merge(field, 1L, Long::sum);
                        }
                    }
                }
            }
        }
        
        stats.setTopConflictFields(fieldConflictCounts.entrySet().stream()
            .sorted(Map.Entry.<String, Long>comparingByValue().reversed())
            .limit(10)
            .collect(Collectors.toMap(
                Map.Entry::getKey,
                Map.Entry::getValue,
                (e1, e2) -> e1,
                LinkedHashMap::new
            )));
        
        return stats;
    }
    
    /**
     * Creates rollback data from conflict history
     */
    public Map<String, Object> createRollbackData(String historyId) {
        ConflictResolutionHistory history = getConflictHistory(historyId);
        if (history == null) {
            return Collections.emptyMap();
        }
        
        Map<String, Object> rollbackData = new HashMap<>();
        
        // Find the original base version from conflict detection
        for (ConflictHistoryEntry entry : history.getHistoryEntries()) {
            if (entry.getEventType() == ConflictHistoryEventType.CONFLICT_DETECTED) {
                Map<String, Object> metadata = entry.getMetadata();
                if (metadata.containsKey("baseVersion")) {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> baseVersion = (Map<String, Object>) metadata.get("baseVersion");
                    rollbackData.putAll(baseVersion);
                    break;
                }
            }
        }
        
        return rollbackData;
    }
    
    /**
     * Generates compliance report
     */
    public ConflictResolutionComplianceReport generateComplianceReport(LocalDateTime fromDate, 
                                                                      LocalDateTime toDate) {
        List<ConflictResolutionHistory> histories = historyDAO.getConflictHistoryByDateRange(fromDate, toDate);
        
        ConflictResolutionComplianceReport report = new ConflictResolutionComplianceReport();
        report.setReportPeriod(fromDate, toDate);
        report.setTotalConflictResolutions(histories.size());
        
        // Audit trail completeness
        long completeAuditTrails = histories.stream()
            .mapToLong(h -> h.getHistoryEntries().isEmpty() ? 0 : 1)
            .sum();
        report.setAuditTrailCompleteness((double) completeAuditTrails / histories.size() * 100);
        
        // User decision tracking
        long resolutionsWithUserDecisions = histories.stream()
            .filter(h -> h.getResolutionType() == ConflictResolutionType.MANUAL)
            .mapToLong(h -> h.getHistoryEntries().stream()
                .anyMatch(e -> e.getEventType() == ConflictHistoryEventType.USER_DECISION) ? 1 : 0)
            .sum();
        
        long manualResolutions = histories.stream()
            .mapToLong(h -> h.getResolutionType() == ConflictResolutionType.MANUAL ? 1 : 0)
            .sum();
        
        if (manualResolutions > 0) {
            report.setUserDecisionTrackingRate((double) resolutionsWithUserDecisions / manualResolutions * 100);
        }
        
        // Error handling
        long resolutionsWithErrors = histories.stream()
            .mapToLong(h -> h.getStatus() == ConflictResolutionStatus.ERROR ? 1 : 0)
            .sum();
        report.setErrorRate((double) resolutionsWithErrors / histories.size() * 100);
        
        return report;
    }
    
    // Helper methods
    
    private ConflictResolutionHistory getOrLoadHistory(String historyId) {
        ConflictResolutionHistory history = activeHistories.get(historyId);
        if (history == null) {
            history = historyDAO.getConflictHistory(historyId);
            if (history != null) {
                activeHistories.put(historyId, history);
            }
        }
        return history;
    }
    
    private String findHistoryId(String ncId, String userId) {
        return activeHistories.values().stream()
            .filter(h -> h.getNcId().equals(ncId) && h.getUserId().equals(userId))
            .findFirst()
            .map(ConflictResolutionHistory::getHistoryId)
            .orElse(null);
    }
    
    private ConflictDetectionResult createDetectionResultFromResolution(ConflictResolutionResult result) {
        Map<String, FieldConflict> conflicts = result.getUnresolvedConflicts();
        Set<String> modifiedFields = new HashSet<>(conflicts.keySet());
        
        return new ConflictDetectionResult(
            result.getNcId(),
            conflicts,
            modifiedFields,
            LocalDateTime.now()
        );
    }
    
    private Map<String, Object> createConflictDetectionMetadata(ConflictDetectionResult detectionResult) {
        Map<String, Object> metadata = new HashMap<>();
        metadata.put("conflictCount", detectionResult.getConflicts().size());
        metadata.put("conflictFields", new ArrayList<>(detectionResult.getConflicts().keySet()));
        metadata.put("modifiedFieldCount", detectionResult.getModifiedFields().size());
        metadata.put("modifiedFields", new ArrayList<>(detectionResult.getModifiedFields()));
        
        // Add conflict types breakdown
        Map<ConflictType, Long> conflictTypes = detectionResult.getConflicts().values().stream()
            .collect(Collectors.groupingBy(
                FieldConflict::getConflictType,
                Collectors.counting()
            ));
        metadata.put("conflictTypes", conflictTypes);
        
        return metadata;
    }
    
    private Map<String, Object> createResolutionMetadata(ConflictResolutionResult result, 
                                                        ConflictResolutionType resolutionType) {
        Map<String, Object> metadata = new HashMap<>();
        metadata.put("fullyResolved", result.isFullyResolved());
        metadata.put("resolvedFieldCount", result.getMergedData().size());
        metadata.put("unresolvedConflictCount", result.getUnresolvedConflicts().size());
        metadata.put("resolutionType", resolutionType.toString());
        
        if (!result.getUnresolvedConflicts().isEmpty()) {
            metadata.put("unresolvedFields", new ArrayList<>(result.getUnresolvedConflicts().keySet()));
        }
        
        return metadata;
    }
    
    private Map<String, Object> createUserDecisionMetadata(String fieldName, FieldResolutionDecision decision) {
        Map<String, Object> metadata = new HashMap<>();
        metadata.put("fieldName", fieldName);
        metadata.put("selectedValue", decision.getSelectedValue());
        metadata.put("decisionType", decision.getDecisionType().toString());
        metadata.put("saveAsPreference", decision.isSaveAsPreference());
        
        if (decision.getReason() != null) {
            metadata.put("reason", decision.getReason());
        }
        
        return metadata;
    }
    
    private Map<String, Object> createAutomaticResolutionMetadata(Map<String, Object> resolvedFields,
                                                                Map<String, FieldConflict> unresolvedConflicts) {
        Map<String, Object> metadata = new HashMap<>();
        metadata.put("resolvedFieldCount", resolvedFields.size());
        metadata.put("resolvedFields", new ArrayList<>(resolvedFields.keySet()));
        metadata.put("unresolvedConflictCount", unresolvedConflicts.size());
        metadata.put("unresolvedFields", new ArrayList<>(unresolvedConflicts.keySet()));
        
        return metadata;
    }
    
    private Map<String, Object> createRollbackMetadata(String reason, Map<String, Object> rollbackData) {
        Map<String, Object> metadata = new HashMap<>();
        metadata.put("reason", reason);
        metadata.put("rollbackFieldCount", rollbackData.size());
        metadata.put("rollbackFields", new ArrayList<>(rollbackData.keySet()));
        
        return metadata;
    }
    
    private Map<String, Object> createErrorMetadata(String errorMessage, Exception exception) {
        Map<String, Object> metadata = new HashMap<>();
        metadata.put("errorMessage", errorMessage);
        
        if (exception != null) {
            metadata.put("exceptionType", exception.getClass().getSimpleName());
            metadata.put("stackTrace", Arrays.toString(exception.getStackTrace()));
        }
        
        return metadata;
    }
}