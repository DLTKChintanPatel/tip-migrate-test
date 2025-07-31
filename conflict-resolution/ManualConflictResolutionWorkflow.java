package com.tiptech.tipqadatamodel.conflictresolution;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 * Manual Conflict Resolution Workflow
 * 
 * Provides comprehensive workflow for manual conflict resolution with user interface support.
 * Handles complex conflicts that cannot be resolved automatically and require user intervention.
 * 
 * Features:
 * - Step-by-step conflict resolution wizard
 * - Field comparison and selection interface
 * - Conflict impact analysis and warnings
 * - User decision validation and confirmation
 * - Collaborative resolution for multiple users
 * - Resolution template and recommendation system
 */
public class ManualConflictResolutionWorkflow {
    
    private static final Logger logger = LogManager.getLogger(ManualConflictResolutionWorkflow.class);
    
    private final ConflictResolutionEngine resolutionEngine;
    private final ConflictHistoryTracker historyTracker;
    private final UserPreferenceManager preferenceManager;
    private final NotificationService notificationService;
    private final Map<String, WorkflowSession> activeSessions;
    
    public ManualConflictResolutionWorkflow(ConflictResolutionEngine resolutionEngine,
                                          ConflictHistoryTracker historyTracker,
                                          UserPreferenceManager preferenceManager) {
        this.resolutionEngine = resolutionEngine;
        this.historyTracker = historyTracker;
        this.preferenceManager = preferenceManager;
        this.notificationService = new NotificationService();
        this.activeSessions = new HashMap<>();
    }
    
    /**
     * Starts manual resolution workflow for a conflict session
     */
    public WorkflowResponse startManualResolution(String sessionId, String userId) {
        logger.info("Starting manual resolution workflow - Session: {} User: {}", sessionId, userId);
        
        try {
            // Get conflict resolution session
            Map<String, ConflictResolutionSession> activeSessions = resolutionEngine.getActiveSessions();
            ConflictResolutionSession conflictSession = activeSessions.get(sessionId);
            
            if (conflictSession == null) {
                return WorkflowResponse.error("Conflict resolution session not found: " + sessionId);
            }
            
            // Create workflow session
            WorkflowSession workflowSession = new WorkflowSession(
                UUID.randomUUID().toString(),
                sessionId,
                userId,
                conflictSession.getConflictContext().getNcId(),
                LocalDateTime.now()
            );
            
            // Initialize workflow steps
            List<WorkflowStep> steps = createWorkflowSteps(conflictSession);
            workflowSession.setSteps(steps);
            workflowSession.setCurrentStepIndex(0);
            
            this.activeSessions.put(workflowSession.getWorkflowId(), workflowSession);
            
            // Get first step data
            WorkflowStep firstStep = steps.get(0);
            WorkflowStepData stepData = prepareStepData(workflowSession, firstStep, conflictSession);
            
            return WorkflowResponse.success(workflowSession.getWorkflowId(), firstStep, stepData);
            
        } catch (Exception e) {
            logger.error("Error starting manual resolution workflow - Session: {}", sessionId, e);
            return WorkflowResponse.error("Failed to start workflow: " + e.getMessage());
        }
    }
    
    /**
     * Processes user input for current workflow step
     */
    public WorkflowResponse processStepInput(String workflowId, WorkflowStepInput input) {
        WorkflowSession session = activeSessions.get(workflowId);
        if (session == null) {
            return WorkflowResponse.error("Workflow session not found: " + workflowId);
        }
        
        logger.debug("Processing step input - Workflow: {} Step: {}", workflowId, session.getCurrentStepIndex());
        
        try {
            WorkflowStep currentStep = session.getCurrentStep();
            
            // Validate input
            ValidationResult validation = validateStepInput(currentStep, input);
            if (!validation.isValid()) {
                return WorkflowResponse.validationError(validation.getErrors());
            }
            
            // Process input based on step type
            WorkflowStepResult stepResult = processStepByType(session, currentStep, input);
            
            if (!stepResult.isSuccess()) {
                return WorkflowResponse.error(stepResult.getErrorMessage());
            }
            
            // Store step result
            session.addStepResult(session.getCurrentStepIndex(), stepResult);
            
            // Move to next step or complete workflow
            if (session.getCurrentStepIndex() < session.getSteps().size() - 1) {
                return moveToNextStep(session);
            } else {
                return completeWorkflow(session);
            }
            
        } catch (Exception e) {
            logger.error("Error processing step input - Workflow: {}", workflowId, e);
            return WorkflowResponse.error("Failed to process input: " + e.getMessage());
        }
    }
    
    /**
     * Moves to previous step in workflow
     */
    public WorkflowResponse moveToPreviousStep(String workflowId) {
        WorkflowSession session = activeSessions.get(workflowId);
        if (session == null) {
            return WorkflowResponse.error("Workflow session not found: " + workflowId);
        }
        
        if (session.getCurrentStepIndex() <= 0) {
            return WorkflowResponse.error("Already at first step");
        }
        
        session.setCurrentStepIndex(session.getCurrentStepIndex() - 1);
        WorkflowStep currentStep = session.getCurrentStep();
        
        // Get conflict session for step data
        ConflictResolutionSession conflictSession = getConflictSession(session.getConflictSessionId());
        WorkflowStepData stepData = prepareStepData(session, currentStep, conflictSession);
        
        logger.debug("Moved to previous step - Workflow: {} Step: {}", workflowId, session.getCurrentStepIndex());
        
        return WorkflowResponse.success(workflowId, currentStep, stepData);
    }
    
    /**
     * Gets current workflow status
     */
    public WorkflowStatus getWorkflowStatus(String workflowId) {
        WorkflowSession session = activeSessions.get(workflowId);
        if (session == null) {
            return WorkflowStatus.notFound();
        }
        
        return new WorkflowStatus(
            workflowId,
            session.getConflictSessionId(),
            session.getNcId(),
            session.getUserId(),
            session.getCurrentStepIndex(),
            session.getSteps().size(),
            session.getStartedAt(),
            calculateProgress(session)
        );
    }
    
    /**
     * Cancels workflow session
     */
    public boolean cancelWorkflow(String workflowId, String reason) {
        WorkflowSession session = activeSessions.remove(workflowId);
        if (session != null) {
            session.setStatus(WorkflowSessionStatus.CANCELLED);
            session.setCancelReason(reason);
            session.setCompletedAt(LocalDateTime.now());
            
            logger.info("Cancelled workflow session: {} - Reason: {}", workflowId, reason);
            return true;
        }
        
        return false;
    }
    
    /**
     * Gets conflict field comparison data
     */
    public FieldComparisonData getFieldComparison(String conflictSessionId, String fieldName) {
        ConflictResolutionSession session = getConflictSession(conflictSessionId);
        if (session == null) {
            return null;
        }
        
        FieldConflict conflict = session.getUnresolvedConflicts().get(fieldName);
        if (conflict == null) {
            return null;
        }
        
        return new FieldComparisonData(
            fieldName,
            conflict.getFieldType(),
            conflict.getBaseValue(),
            conflict.getConflictingValues(),
            createFieldMetadata(conflict),
            generateFieldRecommendation(conflict),
            getFieldValidationRules(fieldName)
        );
    }
    
    /**
     * Gets conflict resolution recommendations
     */
    public List<ResolutionRecommendation> getResolutionRecommendations(String conflictSessionId) {
        ConflictResolutionSession session = getConflictSession(conflictSessionId);
        if (session == null) {
            return Collections.emptyList();
        }
        
        List<ResolutionRecommendation> recommendations = new ArrayList<>();
        
        for (Map.Entry<String, FieldConflict> entry : session.getUnresolvedConflicts().entrySet()) {
            String fieldName = entry.getKey();
            FieldConflict conflict = entry.getValue();
            
            ResolutionRecommendation recommendation = generateRecommendation(fieldName, conflict);
            if (recommendation != null) {
                recommendations.add(recommendation);
            }
        }
        
        // Sort by confidence/priority
        recommendations.sort((r1, r2) -> Double.compare(r2.getConfidence(), r1.getConfidence()));
        
        return recommendations;
    }
    
    /**
     * Applies resolution template to workflow
     */
    public WorkflowResponse applyResolutionTemplate(String workflowId, String templateId) {
        WorkflowSession session = activeSessions.get(workflowId);
        if (session == null) {
            return WorkflowResponse.error("Workflow session not found: " + workflowId);
        }
        
        ResolutionTemplate template = getResolutionTemplate(templateId);
        if (template == null) {
            return WorkflowResponse.error("Resolution template not found: " + templateId);
        }
        
        // Apply template decisions to workflow
        ConflictResolutionSession conflictSession = getConflictSession(session.getConflictSessionId());
        Map<String, FieldResolutionDecision> templateDecisions = 
            template.generateDecisions(conflictSession.getUnresolvedConflicts());
        
        // Store template decisions in session
        session.setTemplateDecisions(templateDecisions);
        
        logger.info("Applied resolution template: {} to workflow: {}", templateId, workflowId);
        
        return WorkflowResponse.templateApplied(templateDecisions);
    }
    
    // Helper methods
    
    private List<WorkflowStep> createWorkflowSteps(ConflictResolutionSession conflictSession) {
        List<WorkflowStep> steps = new ArrayList<>();
        
        // Step 1: Conflict Overview
        steps.add(new WorkflowStep(
            WorkflowStepType.CONFLICT_OVERVIEW,
            "Conflict Overview",
            "Review conflicts and understand the situation",
            true
        ));
        
        // Step 2: Field Resolution (one step for all fields)
        if (!conflictSession.getUnresolvedConflicts().isEmpty()) {
            steps.add(new WorkflowStep(
                WorkflowStepType.FIELD_RESOLUTION,
                "Resolve Conflicts",
                "Make decisions for each conflicting field",
                true
            ));
        }
        
        // Step 3: Impact Review
        steps.add(new WorkflowStep(
            WorkflowStepType.IMPACT_REVIEW,
            "Review Impact",
            "Review the impact of your resolution decisions",
            true
        ));
        
        // Step 4: Final Confirmation
        steps.add(new WorkflowStep(
            WorkflowStepType.CONFIRMATION,
            "Confirm Resolution",
            "Confirm and apply your conflict resolution",
            true
        ));
        
        return steps;
    }
    
    private WorkflowStepData prepareStepData(WorkflowSession session, WorkflowStep step, 
                                           ConflictResolutionSession conflictSession) {
        switch (step.getType()) {
            case CONFLICT_OVERVIEW:
                return prepareOverviewData(conflictSession);
                
            case FIELD_RESOLUTION:
                return prepareFieldResolutionData(conflictSession, session);
                
            case IMPACT_REVIEW:
                return prepareImpactReviewData(session, conflictSession);
                
            case CONFIRMATION:
                return prepareConfirmationData(session, conflictSession);
                
            default:
                return new WorkflowStepData(step.getType(), Collections.emptyMap());
        }
    }
    
    private WorkflowStepData prepareOverviewData(ConflictResolutionSession conflictSession) {
        Map<String, Object> data = new HashMap<>();
        
        data.put("ncId", conflictSession.getConflictContext().getNcId());
        data.put("conflictCount", conflictSession.getUnresolvedConflicts().size());
        data.put("conflictFields", new ArrayList<>(conflictSession.getUnresolvedConflicts().keySet()));
        
        // Add conflict summary by type
        Map<ConflictType, Long> conflictTypes = conflictSession.getUnresolvedConflicts().values().stream()
            .collect(Collectors.groupingBy(FieldConflict::getConflictType, Collectors.counting()));
        data.put("conflictTypes", conflictTypes);
        
        // Add severity analysis
        Map<ConflictSeverity, Long> severities = conflictSession.getUnresolvedConflicts().values().stream()
            .collect(Collectors.groupingBy(
                conflict -> (ConflictSeverity) conflict.getMetadata().getOrDefault("severity", ConflictSeverity.LOW),
                Collectors.counting()
            ));
        data.put("severities", severities);
        
        return new WorkflowStepData(WorkflowStepType.CONFLICT_OVERVIEW, data);
    }
    
    private WorkflowStepData prepareFieldResolutionData(ConflictResolutionSession conflictSession, 
                                                       WorkflowSession session) {
        Map<String, Object> data = new HashMap<>();
        
        List<FieldComparisonData> fieldComparisons = new ArrayList<>();
        for (Map.Entry<String, FieldConflict> entry : conflictSession.getUnresolvedConflicts().entrySet()) {
            String fieldName = entry.getKey();
            FieldConflict conflict = entry.getValue();
            
            FieldComparisonData comparison = new FieldComparisonData(
                fieldName,
                conflict.getFieldType(),
                conflict.getBaseValue(),
                conflict.getConflictingValues(),
                createFieldMetadata(conflict),
                generateFieldRecommendation(conflict),
                getFieldValidationRules(fieldName)
            );
            
            fieldComparisons.add(comparison);
        }
        
        data.put("fieldComparisons", fieldComparisons);
        data.put("recommendations", getResolutionRecommendations(conflictSession.getSessionId()));
        data.put("availableTemplates", getAvailableTemplates());
        
        return new WorkflowStepData(WorkflowStepType.FIELD_RESOLUTION, data);
    }
    
    private WorkflowStepData prepareImpactReviewData(WorkflowSession session, 
                                                   ConflictResolutionSession conflictSession) {
        Map<String, Object> data = new HashMap<>();
        
        // Calculate impact of user decisions
        Map<String, FieldResolutionDecision> decisions = session.getFieldDecisions();
        ResolutionImpact impact = calculateResolutionImpact(decisions, conflictSession);
        
        data.put("impact", impact);
        data.put("decisions", decisions);
        data.put("changedFields", decisions.keySet());
        
        return new WorkflowStepData(WorkflowStepType.IMPACT_REVIEW, data);
    }
    
    private WorkflowStepData prepareConfirmationData(WorkflowSession session, 
                                                   ConflictResolutionSession conflictSession) {
        Map<String, Object> data = new HashMap<>();
        
        data.put("ncId", conflictSession.getConflictContext().getNcId());
        data.put("totalConflicts", conflictSession.getDetectionResult().getConflicts().size());
        data.put("resolvedConflicts", session.getFieldDecisions().size());
        data.put("decisions", session.getFieldDecisions());
        
        // Summary statistics
        Map<ResolutionDecisionType, Long> decisionTypes = session.getFieldDecisions().values().stream()
            .collect(Collectors.groupingBy(
                FieldResolutionDecision::getDecisionType,
                Collectors.counting()
            ));
        data.put("decisionTypes", decisionTypes);
        
        return new WorkflowStepData(WorkflowStepType.CONFIRMATION, data);
    }
    
    private ValidationResult validateStepInput(WorkflowStep step, WorkflowStepInput input) {
        List<String> errors = new ArrayList<>();
        
        switch (step.getType()) {
            case FIELD_RESOLUTION:
                validateFieldResolutionInput(input, errors);
                break;
                
            case CONFIRMATION:
                validateConfirmationInput(input, errors);
                break;
                
            default:
                // No validation needed for other steps
                break;
        }
        
        return new ValidationResult(errors.isEmpty(), errors);
    }
    
    private void validateFieldResolutionInput(WorkflowStepInput input, List<String> errors) {
        Map<String, Object> inputData = input.getData();
        
        if (!inputData.containsKey("fieldDecisions")) {
            errors.add("Field decisions are required");
            return;
        }
        
        @SuppressWarnings("unchecked")
        Map<String, FieldResolutionDecision> decisions = 
            (Map<String, FieldResolutionDecision>) inputData.get("fieldDecisions");
        
        if (decisions.isEmpty()) {
            errors.add("At least one field decision is required");
        }
        
        // Validate each decision
        for (Map.Entry<String, FieldResolutionDecision> entry : decisions.entrySet()) {
            String fieldName = entry.getKey();
            FieldResolutionDecision decision = entry.getValue();
            
            if (decision.getSelectedValue() == null) {
                errors.add("Selected value is required for field: " + fieldName);
            }
            
            if (decision.getDecisionType() == null) {
                errors.add("Decision type is required for field: " + fieldName);
            }
        }
    }
    
    private void validateConfirmationInput(WorkflowStepInput input, List<String> errors) {
        Map<String, Object> inputData = input.getData();
        
        if (!inputData.containsKey("confirmed") || !Boolean.TRUE.equals(inputData.get("confirmed"))) {
            errors.add("Confirmation is required");
        }
    }
    
    private WorkflowStepResult processStepByType(WorkflowSession session, WorkflowStep step, 
                                               WorkflowStepInput input) {
        switch (step.getType()) {
            case CONFLICT_OVERVIEW:
                return WorkflowStepResult.success("Overview completed");
                
            case FIELD_RESOLUTION:
                return processFieldResolutionStep(session, input);
                
            case IMPACT_REVIEW:
                return WorkflowStepResult.success("Impact review completed");
                
            case CONFIRMATION:
                return processConfirmationStep(session, input);
                
            default:
                return WorkflowStepResult.error("Unknown step type: " + step.getType());
        }
    }
    
    private WorkflowStepResult processFieldResolutionStep(WorkflowSession session, WorkflowStepInput input) {
        @SuppressWarnings("unchecked")
        Map<String, FieldResolutionDecision> decisions = 
            (Map<String, FieldResolutionDecision>) input.getData().get("fieldDecisions");
        
        session.setFieldDecisions(decisions);
        
        // Record user decisions in history
        for (Map.Entry<String, FieldResolutionDecision> entry : decisions.entrySet()) {
            historyTracker.recordUserDecision(
                session.getConflictSessionId(),
                entry.getKey(),
                entry.getValue(),
                session.getUserId()
            );
        }
        
        return WorkflowStepResult.success("Field decisions recorded");
    }
    
    private WorkflowStepResult processConfirmationStep(WorkflowSession session, WorkflowStepInput input) {
        // Apply resolution decisions
        try {
            ConflictResolutionResult result = resolutionEngine.continueManualResolution(
                session.getConflictSessionId(),
                session.getFieldDecisions()
            );
            
            if (result.isFullyResolved()) {
                session.setStatus(WorkflowSessionStatus.COMPLETED);
                session.setCompletedAt(LocalDateTime.now());
                
                // Send completion notification
                notificationService.sendResolutionCompleted(
                    session.getUserId(),
                    session.getNcId(),
                    result
                );
                
                return WorkflowStepResult.success("Conflict resolution completed successfully");
            } else {
                return WorkflowStepResult.error("Conflict resolution was not fully completed");
            }
            
        } catch (Exception e) {
            logger.error("Error applying conflict resolution - Workflow: {}", session.getWorkflowId(), e);
            return WorkflowStepResult.error("Failed to apply resolution: " + e.getMessage());
        }
    }
    
    private WorkflowResponse moveToNextStep(WorkflowSession session) {
        session.setCurrentStepIndex(session.getCurrentStepIndex() + 1);
        WorkflowStep nextStep = session.getCurrentStep();
        
        ConflictResolutionSession conflictSession = getConflictSession(session.getConflictSessionId());
        WorkflowStepData stepData = prepareStepData(session, nextStep, conflictSession);
        
        return WorkflowResponse.success(session.getWorkflowId(), nextStep, stepData);
    }
    
    private WorkflowResponse completeWorkflow(WorkflowSession session) {
        session.setStatus(WorkflowSessionStatus.COMPLETED);
        session.setCompletedAt(LocalDateTime.now());
        
        activeSessions.remove(session.getWorkflowId());
        
        logger.info("Completed manual resolution workflow: {} for NC: {}", 
                   session.getWorkflowId(), session.getNcId());
        
        return WorkflowResponse.completed(session.getWorkflowId());
    }
    
    private ConflictResolutionSession getConflictSession(String sessionId) {
        return resolutionEngine.getActiveSessions().get(sessionId);
    }
    
    private double calculateProgress(WorkflowSession session) {
        if (session.getSteps().isEmpty()) {
            return 0.0;
        }
        
        return (double) session.getCurrentStepIndex() / session.getSteps().size() * 100.0;
    }
    
    private Map<String, Object> createFieldMetadata(FieldConflict conflict) {
        Map<String, Object> metadata = new HashMap<>();
        metadata.put("conflictType", conflict.getConflictType());
        metadata.put("detectedAt", conflict.getDetectedAt());
        metadata.put("severity", conflict.getMetadata().getOrDefault("severity", ConflictSeverity.LOW));
        return metadata;
    }
    
    private FieldRecommendation generateFieldRecommendation(FieldConflict conflict) {
        // Generate recommendation based on field type and conflict
        ResolutionPreferenceType recommendedType = null;
        double confidence = 0.5;
        String reason = "";
        
        switch (conflict.getFieldType()) {
            case STRING:
                if (conflict.getConflictType() == ConflictType.MODIFY_MODIFY) {
                    recommendedType = ResolutionPreferenceType.CONCATENATE;
                    confidence = 0.7;
                    reason = "String fields can often be safely concatenated";
                }
                break;
                
            case INTEGER:
            case DECIMAL:
                recommendedType = ResolutionPreferenceType.TAKE_NUMERIC_MAX;
                confidence = 0.6;
                reason = "Taking maximum value is often safer for numeric fields";
                break;
                
            case DATE:
                recommendedType = ResolutionPreferenceType.TAKE_LATEST;
                confidence = 0.8;
                reason = "Latest date is usually more accurate";
                break;
                
            default:
                recommendedType = ResolutionPreferenceType.MANUAL_REVIEW;
                confidence = 0.3;
                reason = "Manual review recommended for this field type";
                break;
        }
        
        return new FieldRecommendation(recommendedType, confidence, reason);
    }
    
    private List<FieldValidationRule> getFieldValidationRules(String fieldName) {
        // This would integrate with existing validation rules
        return Collections.emptyList();
    }
    
    private ResolutionRecommendation generateRecommendation(String fieldName, FieldConflict conflict) {
        FieldRecommendation fieldRec = generateFieldRecommendation(conflict);
        
        return new ResolutionRecommendation(
            fieldName,
            fieldRec.getRecommendedType(),
            fieldRec.getConfidence(),
            fieldRec.getReason(),
            createRecommendationMetadata(conflict)
        );
    }
    
    private Map<String, Object> createRecommendationMetadata(FieldConflict conflict) {
        Map<String, Object> metadata = new HashMap<>();
        metadata.put("fieldType", conflict.getFieldType());
        metadata.put("conflictType", conflict.getConflictType());
        metadata.put("valueCount", conflict.getConflictingValues().size());
        return metadata;
    }
    
    private ResolutionTemplate getResolutionTemplate(String templateId) {
        // This would load template from database or configuration
        return null;
    }
    
    private List<ResolutionTemplate> getAvailableTemplates() {
        // This would return available templates
        return Collections.emptyList();
    }
    
    private ResolutionImpact calculateResolutionImpact(Map<String, FieldResolutionDecision> decisions,
                                                     ConflictResolutionSession conflictSession) {
        ResolutionImpact impact = new ResolutionImpact();
        
        int criticalFields = 0;
        int automaticDecisions = 0;
        
        for (Map.Entry<String, FieldResolutionDecision> entry : decisions.entrySet()) {
            String fieldName = entry.getKey();
            FieldResolutionDecision decision = entry.getValue();
            
            if (fieldName.matches("(?i).*(ncsn|ncnumber|nc_status).*")) {
                criticalFields++;
            }
            
            if (decision.getDecisionType() != ResolutionDecisionType.MANUAL_SELECT) {
                automaticDecisions++;
            }
        }
        
        impact.setCriticalFieldsAffected(criticalFields);
        impact.setAutomaticDecisions(automaticDecisions);
        impact.setManualDecisions(decisions.size() - automaticDecisions);
        
        if (criticalFields > 0) {
            impact.setRiskLevel(RiskLevel.HIGH);
        } else if (decisions.size() > 5) {
            impact.setRiskLevel(RiskLevel.MEDIUM);
        } else {
            impact.setRiskLevel(RiskLevel.LOW);
        }
        
        return impact;
    }
}