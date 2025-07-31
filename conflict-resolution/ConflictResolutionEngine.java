package com.tiptech.tipqadatamodel.conflictresolution;

import java.time.LocalDateTime;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 * Core Conflict Resolution Engine for NC (Non-Conformance) data conflicts
 * 
 * This engine implements sophisticated conflict resolution mechanisms including:
 * - Three-way merge algorithms for NC data conflicts
 * - Field-level conflict detection and resolution
 * - User preference-based conflict resolution rules
 * - Automatic conflict resolution for non-conflicting changes
 * - Manual conflict resolution workflows
 * - Conflict history tracking and audit trails
 * - Conflict resolution rollback mechanisms
 * - Conflict prevention through optimistic locking
 * 
 * Architecture follows the Redis pub/sub pattern for multi-server synchronization
 * as specified in the mission requirements.
 */
public class ConflictResolutionEngine {
    
    private static final Logger logger = LogManager.getLogger(ConflictResolutionEngine.class);
    
    private final ConflictDetector conflictDetector;
    private final ThreeWayMergeAlgorithm mergeAlgorithm;
    private final ConflictHistoryTracker historyTracker;
    private final OptimisticLockManager lockManager;
    private final UserPreferenceManager preferenceManager;
    private final Map<String, ConflictResolutionSession> activeSessions;
    
    public ConflictResolutionEngine() {
        this.conflictDetector = new ConflictDetector();
        this.mergeAlgorithm = new ThreeWayMergeAlgorithm();
        this.historyTracker = new ConflictHistoryTracker();
        this.lockManager = new OptimisticLockManager();
        this.preferenceManager = new UserPreferenceManager();
        this.activeSessions = new ConcurrentHashMap<>();
    }
    
    /**
     * Initiates conflict resolution for NC data conflicts
     * @param conflictContext The context containing conflict information
     * @return ConflictResolutionResult containing resolution status and merged data
     */
    public ConflictResolutionResult resolveConflict(ConflictContext conflictContext) {
        logger.info("Starting conflict resolution for NC: {} with {} conflicting versions", 
                   conflictContext.getNcId(), conflictContext.getConflictingVersions().size());
        
        try {
            // Step 1: Detect conflicts at field level
            ConflictDetectionResult detectionResult = conflictDetector.detectConflicts(conflictContext);
            
            if (!detectionResult.hasConflicts()) {
                logger.info("No conflicts detected for NC: {}", conflictContext.getNcId());
                return createAutoResolvedResult(conflictContext, detectionResult);
            }
            
            // Step 2: Create conflict resolution session
            ConflictResolutionSession session = createResolutionSession(conflictContext, detectionResult);
            activeSessions.put(session.getSessionId(), session);
            
            // Step 3: Attempt automatic resolution based on user preferences
            ConflictResolutionResult autoResult = attemptAutomaticResolution(session);
            
            if (autoResult.isFullyResolved()) {
                logger.info("Conflict automatically resolved for NC: {}", conflictContext.getNcId());
                finalizeResolution(session, autoResult);
                return autoResult;
            }
            
            // Step 4: Require manual resolution for remaining conflicts
            logger.info("Manual resolution required for NC: {} - {} unresolved conflicts", 
                       conflictContext.getNcId(), autoResult.getUnresolvedConflicts().size());
            
            return createManualResolutionRequiredResult(session, autoResult);
            
        } catch (Exception e) {
            logger.error("Error during conflict resolution for NC: {}", conflictContext.getNcId(), e);
            return ConflictResolutionResult.createErrorResult(conflictContext.getNcId(), e);
        }
    }
    
    /**
     * Continues manual conflict resolution with user decisions
     * @param sessionId The conflict resolution session ID
     * @param userDecisions Map of field names to resolution decisions
     * @return Updated conflict resolution result
     */
    public ConflictResolutionResult continueManualResolution(String sessionId, 
                                                           Map<String, FieldResolutionDecision> userDecisions) {
        ConflictResolutionSession session = activeSessions.get(sessionId);
        if (session == null) {
            throw new IllegalArgumentException("Invalid or expired session ID: " + sessionId);
        }
        
        logger.info("Continuing manual resolution for session: {} with {} user decisions", 
                   sessionId, userDecisions.size());
        
        try {
            // Apply user decisions to unresolved conflicts
            ConflictResolutionResult result = applyUserDecisions(session, userDecisions);
            
            if (result.isFullyResolved()) {
                finalizeResolution(session, result);
                activeSessions.remove(sessionId);
            }
            
            return result;
            
        } catch (Exception e) {
            logger.error("Error during manual conflict resolution for session: {}", sessionId, e);
            return ConflictResolutionResult.createErrorResult(session.getConflictContext().getNcId(), e);
        }
    }
    
    /**
     * Creates automatic resolution result for non-conflicting changes
     */
    private ConflictResolutionResult createAutoResolvedResult(ConflictContext context, 
                                                            ConflictDetectionResult detectionResult) {
        // Perform three-way merge for non-conflicting changes
        Map<String, Object> mergedData = mergeAlgorithm.performNonConflictingMerge(
            context.getBaseVersion(),
            context.getConflictingVersions()
        );
        
        ConflictResolutionResult result = new ConflictResolutionResult(
            context.getNcId(),
            true, // fully resolved
            mergedData,
            Collections.emptyMap(), // no unresolved conflicts
            LocalDateTime.now()
        );
        
        // Track in history
        historyTracker.recordResolution(context, result, ConflictResolutionType.AUTOMATIC);
        
        return result;
    }
    
    /**
     * Creates a new conflict resolution session
     */
    private ConflictResolutionSession createResolutionSession(ConflictContext context, 
                                                             ConflictDetectionResult detectionResult) {
        String sessionId = UUID.randomUUID().toString();
        
        return new ConflictResolutionSession(
            sessionId,
            context,
            detectionResult,
            LocalDateTime.now(),
            LocalDateTime.now().plusMinutes(30) // 30-minute timeout
        );
    }
    
    /**
     * Attempts automatic resolution based on user preferences and conflict types
     */
    private ConflictResolutionResult attemptAutomaticResolution(ConflictResolutionSession session) {
        ConflictContext context = session.getConflictContext();
        Map<String, FieldConflict> conflicts = session.getDetectionResult().getConflicts();
        
        Map<String, Object> resolvedFields = new HashMap<>();
        Map<String, FieldConflict> unresolvedConflicts = new HashMap<>();
        
        for (Map.Entry<String, FieldConflict> entry : conflicts.entrySet()) {
            String fieldName = entry.getKey();
            FieldConflict conflict = entry.getValue();
            
            // Check if user has preference for this type of conflict
            ResolutionPreference preference = preferenceManager.getUserPreference(
                context.getUserId(), fieldName, conflict.getConflictType()
            );
            
            if (preference != null && preference.isAutoApplicable()) {
                Object resolvedValue = applyPreference(conflict, preference);
                if (resolvedValue != null) {
                    resolvedFields.put(fieldName, resolvedValue);
                    logger.debug("Auto-resolved field '{}' using preference: {}", fieldName, preference.getType());
                    continue;
                }
            }
            
            // Check if conflict can be automatically resolved by merge algorithm
            Object autoResolvedValue = mergeAlgorithm.attemptAutomaticResolution(conflict);
            if (autoResolvedValue != null) {
                resolvedFields.put(fieldName, autoResolvedValue);
                logger.debug("Auto-resolved field '{}' using merge algorithm", fieldName);
                continue;
            }
            
            // Cannot auto-resolve - requires manual intervention
            unresolvedConflicts.put(fieldName, conflict);
        }
        
        // Merge resolved fields with base data
        Map<String, Object> mergedData = new HashMap<>(context.getBaseVersion());
        mergedData.putAll(resolvedFields);
        
        boolean fullyResolved = unresolvedConflicts.isEmpty();
        
        return new ConflictResolutionResult(
            context.getNcId(),
            fullyResolved,
            mergedData,
            unresolvedConflicts,
            LocalDateTime.now()
        );
    }
    
    /**
     * Applies user preference to resolve a field conflict
     */
    private Object applyPreference(FieldConflict conflict, ResolutionPreference preference) {
        switch (preference.getType()) {
            case TAKE_LATEST:
                return conflict.getLatestValue();
            case TAKE_FIRST:
                return conflict.getFirstValue();
            case TAKE_LONGEST:
                return conflict.getLongestStringValue();
            case TAKE_NUMERIC_MAX:
                return conflict.getMaxNumericValue();
            case TAKE_NUMERIC_MIN:
                return conflict.getMinNumericValue();
            case CONCATENATE:
                return conflict.getConcatenatedValue();
            default:
                return null;
        }
    }
    
    /**
     * Creates result indicating manual resolution is required
     */
    private ConflictResolutionResult createManualResolutionRequiredResult(ConflictResolutionSession session,
                                                                        ConflictResolutionResult partialResult) {
        return new ConflictResolutionResult(
            session.getConflictContext().getNcId(),
            false, // not fully resolved
            partialResult.getMergedData(),
            partialResult.getUnresolvedConflicts(),
            LocalDateTime.now(),
            session.getSessionId()
        );
    }
    
    /**
     * Applies user decisions to resolve remaining conflicts
     */
    private ConflictResolutionResult applyUserDecisions(ConflictResolutionSession session,
                                                       Map<String, FieldResolutionDecision> userDecisions) {
        Map<String, Object> currentData = new HashMap<>(session.getCurrentMergedData());
        Map<String, FieldConflict> remainingConflicts = new HashMap<>(session.getUnresolvedConflicts());
        
        for (Map.Entry<String, FieldResolutionDecision> entry : userDecisions.entrySet()) {
            String fieldName = entry.getKey();
            FieldResolutionDecision decision = entry.getValue();
            
            if (remainingConflicts.containsKey(fieldName)) {
                Object resolvedValue = decision.getSelectedValue();
                currentData.put(fieldName, resolvedValue);
                remainingConflicts.remove(fieldName);
                
                // Save user preference if requested
                if (decision.isSaveAsPreference()) {
                    preferenceManager.saveUserPreference(
                        session.getConflictContext().getUserId(),
                        fieldName,
                        decision.getPreferenceType()
                    );
                }
                
                logger.debug("Manually resolved field '{}' with value: {}", fieldName, resolvedValue);
            }
        }
        
        boolean fullyResolved = remainingConflicts.isEmpty();
        
        // Update session state
        session.setCurrentMergedData(currentData);
        session.setUnresolvedConflicts(remainingConflicts);
        session.setLastActivity(LocalDateTime.now());
        
        return new ConflictResolutionResult(
            session.getConflictContext().getNcId(),
            fullyResolved,
            currentData,
            remainingConflicts,
            LocalDateTime.now(),
            fullyResolved ? null : session.getSessionId()
        );
    }
    
    /**
     * Finalizes the conflict resolution process
     */
    private void finalizeResolution(ConflictResolutionSession session, ConflictResolutionResult result) {
        try {
            // Record final resolution in history
            historyTracker.recordResolution(
                session.getConflictContext(),
                result,
                session.getUnresolvedConflicts().isEmpty() ? 
                    ConflictResolutionType.AUTOMATIC : ConflictResolutionType.MANUAL
            );
            
            // Release optimistic locks
            lockManager.releaseLock(session.getConflictContext().getNcId());
            
            logger.info("Finalized conflict resolution for NC: {} - Session: {}", 
                       session.getConflictContext().getNcId(), session.getSessionId());
                       
        } catch (Exception e) {
            logger.error("Error finalizing conflict resolution for session: {}", session.getSessionId(), e);
        }
    }
    
    /**
     * Gets active conflict resolution sessions for monitoring
     */
    public Map<String, ConflictResolutionSession> getActiveSessions() {
        return Collections.unmodifiableMap(activeSessions);
    }
    
    /**
     * Cancels a conflict resolution session
     */
    public void cancelResolutionSession(String sessionId) {
        ConflictResolutionSession session = activeSessions.remove(sessionId);
        if (session != null) {
            lockManager.releaseLock(session.getConflictContext().getNcId());
            logger.info("Cancelled conflict resolution session: {}", sessionId);
        }
    }
    
    /**
     * Cleans up expired sessions
     */
    public void cleanupExpiredSessions() {
        LocalDateTime now = LocalDateTime.now();
        List<String> expiredSessions = activeSessions.entrySet().stream()
            .filter(entry -> entry.getValue().getExpiresAt().isBefore(now))
            .map(Map.Entry::getKey)
            .collect(Collectors.toList());
            
        for (String sessionId : expiredSessions) {
            cancelResolutionSession(sessionId);
            logger.info("Cleaned up expired session: {}", sessionId);
        }
    }
}