package com.tiptech.tipqadatamodel.conflictresolution;

import java.util.*;
import java.util.stream.Collectors;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 * Integration with existing NC data validation rules
 * 
 * Integrates the conflict resolution system with the existing NC validation framework
 * to ensure that resolved conflicts still meet all business rules and constraints.
 * 
 * Features:
 * - Pre-resolution validation of conflict data
 * - Post-resolution validation of merged data
 * - Business rule enforcement during resolution
 * - Custom validation rules for conflict scenarios
 * - Integration with existing NC validation pipeline
 * - Validation error handling and reporting
 */
public class NCValidationIntegration {
    
    private static final Logger logger = LogManager.getLogger(NCValidationIntegration.class);
    
    private final NonconformanceGeneralDAO ncDAO;
    private final List<ConflictValidationRule> validationRules;
    private final Map<String, FieldValidator> fieldValidators;
    
    public NCValidationIntegration() {
        this.ncDAO = new NonconformanceGeneralDAO();
        this.validationRules = initializeValidationRules();
        this.fieldValidators = initializeFieldValidators();
    }
    
    /**
     * Validates conflict context before resolution begins
     */
    public ValidationResult validateConflictData(ConflictContext context) {
        logger.debug("Validating conflict data for NC: {}", context.getNcId());
        
        List<ValidationError> errors = new ArrayList<>();
        List<ValidationWarning> warnings = new ArrayList<>();
        
        try {
            // Validate base version
            validateNCData(context.getBaseVersion(), "base version", errors, warnings);
            
            // Validate each conflicting version
            for (int i = 0; i < context.getConflictingVersions().size(); i++) {
                Map<String, Object> version = context.getConflictingVersions().get(i);
                validateNCData(version, "conflicting version " + (i + 1), errors, warnings);
            }
            
            // Apply conflict-specific validation rules
            for (ConflictValidationRule rule : validationRules) {
                if (rule.appliesTo(context)) {
                    ValidationRuleResult ruleResult = rule.validate(context);
                    errors.addAll(ruleResult.getErrors());
                    warnings.addAll(ruleResult.getWarnings());
                }
            }
            
            logger.debug("Conflict data validation completed for NC: {} - {} errors, {} warnings", 
                        context.getNcId(), errors.size(), warnings.size());
            
            return new ValidationResult(errors.isEmpty(), errors, warnings);
            
        } catch (Exception e) {
            logger.error("Error validating conflict data for NC: {}", context.getNcId(), e);
            errors.add(new ValidationError("VALIDATION_ERROR", "Validation failed: " + e.getMessage()));
            return new ValidationResult(false, errors, warnings);
        }
    }
    
    /**
     * Validates resolved conflict data before applying changes
     */
    public ValidationResult validateResolvedData(String ncId, Map<String, Object> resolvedData) {
        logger.debug("Validating resolved data for NC: {}", ncId);
        
        List<ValidationError> errors = new ArrayList<>();
        List<ValidationWarning> warnings = new ArrayList<>();
        
        try {
            // Basic NC data validation
            validateNCData(resolvedData, "resolved data", errors, warnings);
            
            // Business rule validation
            validateBusinessRules(ncId, resolvedData, errors, warnings);
            
            // Cross-field validation
            validateCrossFieldConstraints(resolvedData, errors, warnings);
            
            // Workflow validation
            validateWorkflowConstraints(ncId, resolvedData, errors, warnings);
            
            logger.debug("Resolved data validation completed for NC: {} - {} errors, {} warnings", 
                        ncId, errors.size(), warnings.size());
            
            return new ValidationResult(errors.isEmpty(), errors, warnings);
            
        } catch (Exception e) {
            logger.error("Error validating resolved data for NC: {}", ncId, e);
            errors.add(new ValidationError("VALIDATION_ERROR", "Resolution validation failed: " + e.getMessage()));
            return new ValidationResult(false, errors, warnings);
        }
    }
    
    /**
     * Validates field resolution decisions
     */
    public ValidationResult validateFieldDecision(String fieldName, Object selectedValue, 
                                                FieldConflict conflict) {
        logger.debug("Validating field decision for field: {}", fieldName);
        
        List<ValidationError> errors = new ArrayList<>();
        List<ValidationWarning> warnings = new ArrayList<>();
        
        try {
            // Get field validator
            FieldValidator validator = fieldValidators.get(fieldName);
            if (validator == null) {
                validator = getDefaultValidatorForType(conflict.getFieldType());
            }
            
            if (validator != null) {
                FieldValidationResult result = validator.validate(selectedValue, conflict);
                errors.addAll(result.getErrors());
                warnings.addAll(result.getWarnings());
            }
            
            // Validate against field constraints
            validateFieldConstraints(fieldName, selectedValue, errors, warnings);
            
            return new ValidationResult(errors.isEmpty(), errors, warnings);
            
        } catch (Exception e) {
            logger.error("Error validating field decision for field: {}", fieldName, e);
            errors.add(new ValidationError("FIELD_VALIDATION_ERROR", 
                      "Field validation failed: " + e.getMessage()));
            return new ValidationResult(false, errors, warnings);
        }
    }
    
    /**
     * Gets validation rules for a specific field
     */
    public List<FieldValidationRule> getFieldValidationRules(String fieldName) {
        return fieldValidators.entrySet().stream()
            .filter(entry -> entry.getKey().equals(fieldName) || entry.getKey().equals("*"))
            .map(entry -> entry.getValue().getValidationRules())
            .flatMap(List::stream)
            .collect(Collectors.toList());
    }
    
    /**
     * Validates conflict resolution impact
     */
    public ValidationResult validateResolutionImpact(ConflictContext context, 
                                                   Map<String, FieldResolutionDecision> decisions) {
        logger.debug("Validating resolution impact for NC: {}", context.getNcId());
        
        List<ValidationError> errors = new ArrayList<>();
        List<ValidationWarning> warnings = new ArrayList<>();
        
        try {
            // Check for critical field changes
            for (Map.Entry<String, FieldResolutionDecision> entry : decisions.entrySet()) {
                String fieldName = entry.getKey();
                FieldResolutionDecision decision = entry.getValue();
                
                if (isCriticalField(fieldName)) {
                    Object baseValue = context.getBaseVersion().get(fieldName);
                    if (!Objects.equals(baseValue, decision.getSelectedValue())) {
                        warnings.add(new ValidationWarning("CRITICAL_FIELD_CHANGE", 
                                    "Critical field '" + fieldName + "' is being changed"));
                    }
                }
            }
            
            // Check for workflow impact
            validateWorkflowImpact(context, decisions, errors, warnings);
            
            // Check for dependent record impact
            validateDependentRecordImpact(context.getNcId(), decisions, errors, warnings);
            
            return new ValidationResult(errors.isEmpty(), errors, warnings);
            
        } catch (Exception e) {
            logger.error("Error validating resolution impact for NC: {}", context.getNcId(), e);
            errors.add(new ValidationError("IMPACT_VALIDATION_ERROR", 
                      "Impact validation failed: " + e.getMessage()));
            return new ValidationResult(false, errors, warnings);
        }
    }
    
    // Helper methods
    
    private void validateNCData(Map<String, Object> ncData, String dataType, 
                              List<ValidationError> errors, List<ValidationWarning> warnings) {
        // Validate required fields
        List<String> requiredFields = getRequiredFields();
        for (String field : requiredFields) {
            if (!ncData.containsKey(field) || ncData.get(field) == null) {
                errors.add(new ValidationError("REQUIRED_FIELD_MISSING", 
                          "Required field '" + field + "' is missing in " + dataType));
            }
        }
        
        // Validate field formats and constraints
        for (Map.Entry<String, Object> entry : ncData.entrySet()) {
            String fieldName = entry.getKey();
            Object value = entry.getValue();
            
            FieldValidator validator = fieldValidators.get(fieldName);
            if (validator != null) {
                FieldValidationResult result = validator.validate(value, null);
                errors.addAll(result.getErrors());
                warnings.addAll(result.getWarnings());
            }
        }
    }
    
    private void validateBusinessRules(String ncId, Map<String, Object> ncData, 
                                     List<ValidationError> errors, List<ValidationWarning> warnings) {
        // Validate NC type-specific rules
        String ncType = (String) ncData.get("NC_TYPE");
        if (ncType != null) {
            validateNCTypeRules(ncType, ncData, errors, warnings);
        }
        
        // Validate status transition rules
        String currentStatus = getCurrentNCStatus(ncId);
        String newStatus = (String) ncData.get("NC_STATUS");
        if (newStatus != null && !isValidStatusTransition(currentStatus, newStatus)) {
            errors.add(new ValidationError("INVALID_STATUS_TRANSITION", 
                      "Invalid status transition from '" + currentStatus + "' to '" + newStatus + "'"));
        }
        
        // Validate quantity constraints
        validateQuantityConstraints(ncData, errors, warnings);
        
        // Validate date constraints
        validateDateConstraints(ncData, errors, warnings);
    }
    
    private void validateCrossFieldConstraints(Map<String, Object> ncData, 
                                             List<ValidationError> errors, List<ValidationWarning> warnings) {
        // Validate quantity relationships
        Object qtyNC = ncData.get("NC_QTY_NC");
        Object qtyInsp = ncData.get("NC_QTY_INSP");
        
        if (qtyNC != null && qtyInsp != null) {
            try {
                double qtyNCValue = Double.parseDouble(String.valueOf(qtyNC));
                double qtyInspValue = Double.parseDouble(String.valueOf(qtyInsp));
                
                if (qtyNCValue > qtyInspValue) {
                    warnings.add(new ValidationWarning("QTY_RELATIONSHIP", 
                                "NC quantity is greater than inspected quantity"));
                }
            } catch (NumberFormatException e) {
                // Ignore non-numeric values
            }
        }
        
        // Validate date relationships
        Object dateCreated = ncData.get("NC_DATE_CREAT");
        Object dateClosed = ncData.get("NC_DATE_CLS");
        
        if (dateCreated != null && dateClosed != null) {
            // Add date comparison logic here
        }
    }
    
    private void validateWorkflowConstraints(String ncId, Map<String, Object> ncData, 
                                           List<ValidationError> errors, List<ValidationWarning> warnings) {
        String status = (String) ncData.get("NC_STATUS");
        if (status == null) return;
        
        // Get current workflow state
        NCWorkflowState currentState = getCurrentWorkflowState(ncId);
        
        // Validate required fields for status
        List<String> requiredForStatus = getRequiredFieldsForStatus(status);
        for (String field : requiredForStatus) {
            if (!ncData.containsKey(field) || ncData.get(field) == null) {
                errors.add(new ValidationError("WORKFLOW_FIELD_REQUIRED", 
                          "Field '" + field + "' is required for status '" + status + "'"));
            }
        }
        
        // Validate approvals
        if (requiresApproval(status) && !hasValidApprovals(ncId, ncData)) {
            errors.add(new ValidationError("APPROVAL_REQUIRED", 
                      "Approval is required for status '" + status + "'"));
        }
    }
    
    private void validateFieldConstraints(String fieldName, Object value, 
                                        List<ValidationError> errors, List<ValidationWarning> warnings) {
        // Field-specific validation logic
        switch (fieldName.toUpperCase()) {
            case "NC_STATUS":
                if (value != null && !isValidNCStatus(String.valueOf(value))) {
                    errors.add(new ValidationError("INVALID_STATUS", 
                              "Invalid NC status: " + value));
                }
                break;
                
            case "NC_PRIORITY":
                if (value != null && !isValidPriority(String.valueOf(value))) {
                    errors.add(new ValidationError("INVALID_PRIORITY", 
                              "Invalid priority value: " + value));
                }
                break;
                
            case "NC_QTY_NC":
            case "NC_QTY_INSP":
                if (value != null) {
                    try {
                        double qty = Double.parseDouble(String.valueOf(value));
                        if (qty < 0) {
                            errors.add(new ValidationError("NEGATIVE_QUANTITY", 
                                      "Quantity cannot be negative: " + qty));
                        }
                    } catch (NumberFormatException e) {
                        errors.add(new ValidationError("INVALID_QUANTITY_FORMAT", 
                                  "Invalid quantity format: " + value));
                    }
                }
                break;
        }
    }
    
    private void validateNCTypeRules(String ncType, Map<String, Object> ncData, 
                                   List<ValidationError> errors, List<ValidationWarning> warnings) {
        // Get NC type configuration
        NCTypeConfiguration config = getNCTypeConfiguration(ncType);
        if (config == null) return;
        
        // Validate required fields for NC type
        for (String requiredField : config.getRequiredFields()) {
            if (!ncData.containsKey(requiredField) || ncData.get(requiredField) == null) {
                errors.add(new ValidationError("NC_TYPE_FIELD_REQUIRED", 
                          "Field '" + requiredField + "' is required for NC type '" + ncType + "'"));
            }
        }
        
        // Validate field constraints for NC type
        for (FieldConstraint constraint : config.getFieldConstraints()) {
            Object value = ncData.get(constraint.getFieldName());
            if (value != null && !constraint.isValid(value)) {
                errors.add(new ValidationError("NC_TYPE_CONSTRAINT_VIOLATION", 
                          constraint.getErrorMessage()));
            }
        }
    }
    
    private void validateQuantityConstraints(Map<String, Object> ncData, 
                                           List<ValidationError> errors, List<ValidationWarning> warnings) {
        // Validate quantity fields are positive
        String[] quantityFields = {"NC_QTY_NC", "NC_QTY_INSP", "NC_LOT_QTY"};
        
        for (String field : quantityFields) {
            Object value = ncData.get(field);
            if (value != null) {
                try {
                    double qty = Double.parseDouble(String.valueOf(value));
                    if (qty < 0) {
                        errors.add(new ValidationError("NEGATIVE_QUANTITY", 
                                  "Quantity field '" + field + "' cannot be negative"));
                    }
                } catch (NumberFormatException e) {
                    errors.add(new ValidationError("INVALID_QUANTITY", 
                              "Invalid quantity value in field '" + field + "': " + value));
                }
            }
        }
    }
    
    private void validateDateConstraints(Map<String, Object> ncData, 
                                       List<ValidationError> errors, List<ValidationWarning> warnings) {
        // Validate date fields are in correct format and logical order
        // This would integrate with the existing date validation logic
    }
    
    private void validateWorkflowImpact(ConflictContext context, 
                                      Map<String, FieldResolutionDecision> decisions,
                                      List<ValidationError> errors, List<ValidationWarning> warnings) {
        // Check if status changes affect workflow
        FieldResolutionDecision statusDecision = decisions.get("NC_STATUS");
        if (statusDecision != null) {
            String currentStatus = (String) context.getBaseVersion().get("NC_STATUS");
            String newStatus = (String) statusDecision.getSelectedValue();
            
            if (!Objects.equals(currentStatus, newStatus)) {
                warnings.add(new ValidationWarning("STATUS_CHANGE_IMPACT", 
                            "Status change may affect workflow and approvals"));
            }
        }
    }
    
    private void validateDependentRecordImpact(String ncId, 
                                             Map<String, FieldResolutionDecision> decisions,
                                             List<ValidationError> errors, List<ValidationWarning> warnings) {
        // Check if changes affect dependent records (CA, CH, etc.)
        List<String> dependentRecords = findDependentRecords(ncId);
        
        if (!dependentRecords.isEmpty()) {
            warnings.add(new ValidationWarning("DEPENDENT_RECORDS_EXIST", 
                        "Changes may affect " + dependentRecords.size() + " dependent records"));
        }
    }
    
    // Utility methods
    
    private List<String> getRequiredFields() {
        return Arrays.asList("NC_PN", "NC_STATUS", "NC_TYPE", "NC_DATE_CREAT");
    }
    
    private boolean isCriticalField(String fieldName) {
        return Arrays.asList("NCSN", "NCNUMBER", "NC_STATUS", "NC_TYPE", "NC_PN")
                     .contains(fieldName.toUpperCase());
    }
    
    private String getCurrentNCStatus(String ncId) {
        // This would query the current NC status from database
        return "NEW"; // Placeholder
    }
    
    private boolean isValidStatusTransition(String currentStatus, String newStatus) {
        // Define valid status transitions
        Map<String, List<String>> validTransitions = Map.of(
            "NEW", Arrays.asList("WD", "CLS"),
            "WD", Arrays.asList("WCA", "CLS"),
            "WCA", Arrays.asList("WA", "WD"),
            "WA", Arrays.asList("WCL", "WD"),
            "WCL", Arrays.asList("CLS", "WA")
        );
        
        List<String> allowedTransitions = validTransitions.get(currentStatus);
        return allowedTransitions != null && allowedTransitions.contains(newStatus);
    }
    
    private boolean isValidNCStatus(String status) {
        return Arrays.asList("NEW", "WD", "WCA", "WA", "WCL", "CLS").contains(status);
    }
    
    private boolean isValidPriority(String priority) {
        return Arrays.asList("LOW", "MEDIUM", "HIGH", "CRITICAL").contains(priority.toUpperCase());
    }
    
    private NCWorkflowState getCurrentWorkflowState(String ncId) {
        // This would get current workflow state
        return new NCWorkflowState(); // Placeholder
    }
    
    private List<String> getRequiredFieldsForStatus(String status) {
        // Define required fields for each status
        Map<String, List<String>> statusFields = Map.of(
            "WD", Arrays.asList("NC_SUMMARY", "NC_WHO_RESP"),
            "WCA", Arrays.asList("NC_SUMMARY", "NC_WHO_RESP", "NC_DEPT_RESP"),
            "CLS", Arrays.asList("NC_SUMMARY", "NC_DATE_CLS")
        );
        
        return statusFields.getOrDefault(status, Collections.emptyList());
    }
    
    private boolean requiresApproval(String status) {
        return Arrays.asList("WCA", "WCL", "CLS").contains(status);
    }
    
    private boolean hasValidApprovals(String ncId, Map<String, Object> ncData) {
        // This would check approval status
        return true; // Placeholder
    }
    
    private NCTypeConfiguration getNCTypeConfiguration(String ncType) {
        // This would load NC type configuration
        return new NCTypeConfiguration(ncType); // Placeholder
    }
    
    private List<String> findDependentRecords(String ncId) {
        // This would find dependent CA, CH records
        return Collections.emptyList(); // Placeholder
    }
    
    private FieldValidator getDefaultValidatorForType(FieldType fieldType) {
        switch (fieldType) {
            case STRING:
                return new StringFieldValidator();
            case INTEGER:
                return new IntegerFieldValidator();
            case DECIMAL:
                return new DecimalFieldValidator();
            case DATE:
                return new DateFieldValidator();
            case BOOLEAN:
                return new BooleanFieldValidator();
            default:
                return new GenericFieldValidator();
        }
    }
    
    private List<ConflictValidationRule> initializeValidationRules() {
        List<ConflictValidationRule> rules = new ArrayList<>();
        
        // Add conflict-specific validation rules
        rules.add(new StatusConflictValidationRule());
        rules.add(new QuantityConflictValidationRule());
        rules.add(new DateConflictValidationRule());
        rules.add(new CriticalFieldConflictValidationRule());
        
        return rules;
    }
    
    private Map<String, FieldValidator> initializeFieldValidators() {
        Map<String, FieldValidator> validators = new HashMap<>();
        
        // NC-specific field validators
        validators.put("NC_STATUS", new NCStatusValidator());
        validators.put("NC_PRIORITY", new NCPriorityValidator());
        validators.put("NC_QTY_NC", new QuantityValidator());
        validators.put("NC_QTY_INSP", new QuantityValidator());
        validators.put("NC_DATE_CREAT", new DateFieldValidator());
        validators.put("NC_DATE_CLS", new DateFieldValidator());
        validators.put("NC_PN", new PartNumberValidator());
        validators.put("NCNUMBER", new NCNumberValidator());
        
        return validators;
    }
}