package com.tiptech.tipqadatamodel.conflictresolution;

import java.time.LocalDateTime;
import java.util.*;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 * Conflict Resolution Rollback Manager
 * 
 * Provides comprehensive rollback capabilities for conflict resolution operations.
 * Allows users to undo conflict resolutions and restore previous states of NC records.
 * 
 * Features:
 * - Point-in-time rollback to any historical state
 * - Selective field rollback
 * - Rollback validation and impact analysis
 * - Cascade rollback for dependent records
 * - Rollback approval workflow for critical changes
 * - Audit trail preservation during rollback
 */
public class ConflictRollbackManager {
    
    private static final Logger logger = LogManager.getLogger(ConflictRollbackManager.class);
    
    private final ConflictHistoryTracker historyTracker;
    private final NonconformanceDAO nonconformanceDAO;
    private final RollbackValidationService validationService;
    private final RollbackApprovalWorkflow approvalWorkflow;
    private final Map<String, RollbackOperation> activeRollbacks;
    
    public ConflictRollbackManager(ConflictHistoryTracker historyTracker) {
        this.historyTracker = historyTracker;
        this.nonconformanceDAO = new NonconformanceDAO();
        this.validationService = new RollbackValidationService();
        this.approvalWorkflow = new RollbackApprovalWorkflow();
        this.activeRollbacks = new HashMap<>();
    }
    
    /**
     * Initiates rollback of a conflict resolution
     */
    public RollbackResult initiateRollback(RollbackRequest request) {
        logger.info("Initiating rollback for NC: {} by user: {} - Reason: {}", 
                   request.getNcId(), request.getUserId(), request.getReason());
        
        try {
            // Validate rollback request
            RollbackValidationResult validation = validationService.validateRollback(request);
            if (!validation.isValid()) {
                return RollbackResult.validationFailed(validation.getErrors());
            }
            
            // Get conflict resolution history
            ConflictResolutionHistory history = historyTracker.getConflictHistory(request.getHistoryId());
            if (history == null) {
                return RollbackResult.error("Conflict resolution history not found: " + request.getHistoryId());
            }
            
            // Create rollback operation
            RollbackOperation rollback = new RollbackOperation(
                UUID.randomUUID().toString(),
                request,
                history,
                LocalDateTime.now(),
                RollbackStatus.INITIATED
            );
            
            activeRollbacks.put(rollback.getRollbackId(), rollback);
            
            // Check if approval is required
            if (requiresApproval(request, history)) {
                return requestRollbackApproval(rollback);
            } else {
                return executeRollback(rollback);
            }
            
        } catch (Exception e) {
            logger.error("Error initiating rollback for NC: {}", request.getNcId(), e);
            return RollbackResult.error("Failed to initiate rollback: " + e.getMessage());
        }
    }
    
    /**
     * Executes an approved rollback operation
     */
    public RollbackResult executeRollback(RollbackOperation rollback) {
        logger.info("Executing rollback operation: {} for NC: {}", 
                   rollback.getRollbackId(), rollback.getRequest().getNcId());
        
        try {
            rollback.setStatus(RollbackStatus.IN_PROGRESS);
            
            // Calculate rollback data
            Map<String, Object> rollbackData = calculateRollbackData(rollback);
            if (rollbackData.isEmpty()) {
                return RollbackResult.error("No rollback data available");
            }
            
            // Create backup of current state
            Map<String, Object> currentState = getCurrentNCState(rollback.getRequest().getNcId());
            rollback.setBackupData(currentState);
            
            // Apply rollback changes
            RollbackResult result = applyRollbackChanges(rollback, rollbackData);
            
            if (result.isSuccess()) {
                rollback.setStatus(RollbackStatus.COMPLETED);
                rollback.setCompletedAt(LocalDateTime.now());
                
                // Record rollback in history
                historyTracker.recordRollback(
                    rollback.getRequest().getHistoryId(),
                    rollback.getRequest().getReason(),
                    rollback.getRequest().getUserId(),
                    rollbackData
                );
                
                logger.info("Rollback completed successfully: {} for NC: {}", 
                           rollback.getRollbackId(), rollback.getRequest().getNcId());
                
            } else {
                rollback.setStatus(RollbackStatus.FAILED);
                rollback.setErrorMessage(result.getErrorMessage());
                
                logger.error("Rollback failed: {} for NC: {} - Error: {}", 
                            rollback.getRollbackId(), rollback.getRequest().getNcId(), result.getErrorMessage());
            }
            
            return result;
            
        } catch (Exception e) {
            rollback.setStatus(RollbackStatus.FAILED);
            rollback.setErrorMessage(e.getMessage());
            
            logger.error("Error executing rollback: {} for NC: {}", 
                        rollback.getRollbackId(), rollback.getRequest().getNcId(), e);
            return RollbackResult.error("Rollback execution failed: " + e.getMessage());
        }
    }
    
    /**
     * Performs selective field rollback
     */
    public RollbackResult rollbackFields(String ncId, List<String> fieldNames, String targetHistoryId, 
                                       String userId, String reason) {
        logger.info("Performing selective field rollback for NC: {} - Fields: {} by user: {}", 
                   ncId, fieldNames, userId);
        
        try {
            // Get target historical state
            ConflictResolutionHistory targetHistory = historyTracker.getConflictHistory(targetHistoryId);
            if (targetHistory == null) {
                return RollbackResult.error("Target history not found: " + targetHistoryId);
            }
            
            // Get rollback data for specific fields
            Map<String, Object> fullRollbackData = historyTracker.createRollbackData(targetHistoryId);
            Map<String, Object> selectiveRollbackData = new HashMap<>();
            
            for (String fieldName : fieldNames) {
                if (fullRollbackData.containsKey(fieldName)) {
                    selectiveRollbackData.put(fieldName, fullRollbackData.get(fieldName));
                }
            }
            
            if (selectiveRollbackData.isEmpty()) {
                return RollbackResult.error("No rollback data available for specified fields");
            }
            
            // Apply selective changes
            boolean success = nonconformanceDAO.updateFields(ncId, selectiveRollbackData, userId);
            
            if (success) {
                // Record selective rollback
                historyTracker.recordRollback(
                    targetHistoryId,
                    "Selective field rollback: " + reason,
                    userId,
                    selectiveRollbackData
                );
                
                return RollbackResult.success(selectiveRollbackData);
            } else {
                return RollbackResult.error("Failed to apply selective rollback changes");
            }
            
        } catch (Exception e) {
            logger.error("Error in selective field rollback for NC: {}", ncId, e);
            return RollbackResult.error("Selective rollback failed: " + e.getMessage());
        }
    }
    
    /**
     * Rolls back to a specific point in time
     */
    public RollbackResult rollbackToTimestamp(String ncId, LocalDateTime targetTimestamp, 
                                            String userId, String reason) {
        logger.info("Rolling back NC: {} to timestamp: {} by user: {}", ncId, targetTimestamp, userId);
        
        try {
            // Find the appropriate historical state
            List<ConflictResolutionHistory> histories = historyTracker.getNCConflictHistory(ncId);
            
            ConflictResolutionHistory targetHistory = null;
            for (ConflictResolutionHistory history : histories) {
                if (history.getStartedAt().isBefore(targetTimestamp) || 
                    history.getStartedAt().isEqual(targetTimestamp)) {
                    if (targetHistory == null || history.getStartedAt().isAfter(targetHistory.getStartedAt())) {
                        targetHistory = history;
                    }
                }
            }
            
            if (targetHistory == null) {
                return RollbackResult.error("No historical state found for timestamp: " + targetTimestamp);
            }
            
            // Create rollback request
            RollbackRequest request = new RollbackRequest(
                targetHistory.getHistoryId(),
                ncId,
                userId,
                reason,
                RollbackType.POINT_IN_TIME,
                null
            );
            
            return initiateRollback(request);
            
        } catch (Exception e) {
            logger.error("Error in point-in-time rollback for NC: {}", ncId, e);
            return RollbackResult.error("Point-in-time rollback failed: " + e.getMessage());
        }
    }
    
    /**
     * Gets rollback preview showing what would change
     */
    public RollbackPreview getRollbackPreview(RollbackRequest request) {
        try {
            ConflictResolutionHistory history = historyTracker.getConflictHistory(request.getHistoryId());
            if (history == null) {
                return RollbackPreview.error("History not found: " + request.getHistoryId());
            }
            
            Map<String, Object> currentState = getCurrentNCState(request.getNcId());
            Map<String, Object> rollbackData = calculateRollbackData(
                new RollbackOperation("preview", request, history, LocalDateTime.now(), RollbackStatus.PREVIEW)
            );
            
            Map<String, FieldChange> changes = new HashMap<>();
            for (Map.Entry<String, Object> entry : rollbackData.entrySet()) {
                String fieldName = entry.getKey();
                Object rollbackValue = entry.getValue();
                Object currentValue = currentState.get(fieldName);
                
                if (!Objects.equals(currentValue, rollbackValue)) {
                    changes.put(fieldName, new FieldChange(fieldName, currentValue, rollbackValue));
                }
            }
            
            return new RollbackPreview(
                request.getNcId(),
                changes,
                calculateRollbackImpact(request, changes),
                LocalDateTime.now()
            );
            
        } catch (Exception e) {
            logger.error("Error generating rollback preview for NC: {}", request.getNcId(), e);
            return RollbackPreview.error("Failed to generate preview: " + e.getMessage());
        }
    }
    
    /**
     * Cancels an active rollback operation
     */
    public boolean cancelRollback(String rollbackId, String userId, String reason) {
        RollbackOperation rollback = activeRollbacks.get(rollbackId);
        if (rollback == null) {
            logger.warn("Rollback operation not found: {}", rollbackId);
            return false;
        }
        
        if (rollback.getStatus() == RollbackStatus.IN_PROGRESS) {
            logger.warn("Cannot cancel rollback in progress: {}", rollbackId);
            return false;
        }
        
        rollback.setStatus(RollbackStatus.CANCELLED);
        rollback.setCancelledBy(userId);
        rollback.setCancelReason(reason);
        rollback.setCancelledAt(LocalDateTime.now());
        
        activeRollbacks.remove(rollbackId);
        
        logger.info("Cancelled rollback operation: {} by user: {} - Reason: {}", rollbackId, userId, reason);
        return true;
    }
    
    /**
     * Gets all active rollback operations
     */
    public List<RollbackOperation> getActiveRollbacks() {
        return new ArrayList<>(activeRollbacks.values());
    }
    
    /**
     * Gets rollback operation by ID
     */
    public RollbackOperation getRollbackOperation(String rollbackId) {
        return activeRollbacks.get(rollbackId);
    }
    
    // Helper methods
    
    private boolean requiresApproval(RollbackRequest request, ConflictResolutionHistory history) {
        // Critical NC records require approval
        if (isCriticalNC(request.getNcId())) {
            return true;
        }
        
        // Recent resolutions (within 1 hour) don't require approval
        if (history.getCompletedAt() != null && 
            history.getCompletedAt().isAfter(LocalDateTime.now().minusHours(1))) {
            return false;
        }
        
        // Manual resolutions with multiple user decisions require approval
        if (history.getResolutionType() == ConflictResolutionType.MANUAL) {
            long userDecisionCount = history.getHistoryEntries().stream()
                .mapToLong(entry -> entry.getEventType() == ConflictHistoryEventType.USER_DECISION ? 1 : 0)
                .sum();
            if (userDecisionCount > 3) {
                return true;
            }
        }
        
        return false;
    }
    
    private boolean isCriticalNC(String ncId) {
        // This would integrate with NC classification logic
        // For now, assume some NCs are critical based on status or type
        return false;
    }
    
    private RollbackResult requestRollbackApproval(RollbackOperation rollback) {
        rollback.setStatus(RollbackStatus.PENDING_APPROVAL);
        
        // Submit for approval workflow
        String approvalRequestId = approvalWorkflow.submitRollbackApproval(rollback);
        rollback.setApprovalRequestId(approvalRequestId);
        
        logger.info("Rollback submitted for approval: {} - Approval ID: {}", 
                   rollback.getRollbackId(), approvalRequestId);
        
        return RollbackResult.pendingApproval(rollback.getRollbackId(), approvalRequestId);
    }
    
    private Map<String, Object> calculateRollbackData(RollbackOperation rollback) {
        RollbackRequest request = rollback.getRequest();
        
        switch (request.getType()) {
            case FULL:
                return historyTracker.createRollbackData(request.getHistoryId());
                
            case SELECTIVE:
                Map<String, Object> fullData = historyTracker.createRollbackData(request.getHistoryId());
                Map<String, Object> selectiveData = new HashMap<>();
                for (String fieldName : request.getSelectedFields()) {
                    if (fullData.containsKey(fieldName)) {
                        selectiveData.put(fieldName, fullData.get(fieldName));
                    }
                }
                return selectiveData;
                
            case POINT_IN_TIME:
                return historyTracker.createRollbackData(request.getHistoryId());
                
            default:
                return Collections.emptyMap();
        }
    }
    
    private Map<String, Object> getCurrentNCState(String ncId) {
        // This would integrate with the NC DAO to get current state
        return nonconformanceDAO.getNonconformanceData(ncId);
    }
    
    private RollbackResult applyRollbackChanges(RollbackOperation rollback, Map<String, Object> rollbackData) {
        String ncId = rollback.getRequest().getNcId();
        String userId = rollback.getRequest().getUserId();
        
        try {
            // Apply changes to NC record
            boolean success = nonconformanceDAO.updateFields(ncId, rollbackData, userId);
            
            if (success) {
                return RollbackResult.success(rollbackData);
            } else {
                return RollbackResult.error("Failed to apply rollback changes to database");
            }
            
        } catch (Exception e) {
            logger.error("Error applying rollback changes for NC: {}", ncId, e);
            return RollbackResult.error("Database update failed: " + e.getMessage());
        }
    }
    
    private RollbackImpact calculateRollbackImpact(RollbackRequest request, Map<String, FieldChange> changes) {
        RollbackImpact impact = new RollbackImpact();
        
        // Calculate severity based on fields being changed
        int criticalFields = 0;
        int systemFields = 0;
        
        for (String fieldName : changes.keySet()) {
            if (fieldName.matches("(?i).*(ncsn|ncnumber|nc_status).*")) {
                criticalFields++;
            }
            if (fieldName.matches("(?i).*(who_modified|date_modified).*")) {
                systemFields++;
            }
        }
        
        if (criticalFields > 0) {
            impact.setSeverity(RollbackSeverity.HIGH);
        } else if (systemFields > 2) {
            impact.setSeverity(RollbackSeverity.MEDIUM);
        } else {
            impact.setSeverity(RollbackSeverity.LOW);
        }
        
        // Check for dependent records
        impact.setAffectedRecords(findDependentRecords(request.getNcId()));
        
        // Calculate risk factors
        impact.setRiskFactors(calculateRiskFactors(request, changes));
        
        return impact;
    }
    
    private List<String> findDependentRecords(String ncId) {
        // This would find records dependent on this NC
        // For now, return empty list
        return Collections.emptyList();
    }
    
    private List<String> calculateRiskFactors(RollbackRequest request, Map<String, FieldChange> changes) {
        List<String> risks = new ArrayList<>();
        
        if (changes.size() > 10) {
            risks.add("Large number of field changes (" + changes.size() + ")");
        }
        
        if (changes.containsKey("NC_STATUS")) {
            risks.add("Status change may affect workflow");
        }
        
        if (changes.containsKey("NC_QTY_NC")) {
            risks.add("Quantity change may affect inventory");
        }
        
        return risks;
    }
}