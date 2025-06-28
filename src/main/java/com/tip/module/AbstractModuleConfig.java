package com.tip.module;

import java.util.*;

/**
 * Abstract base class providing common functionality for module configurations
 */
public abstract class AbstractModuleConfig implements ModuleConfig {

    protected final Map<String, FieldMetadata> fieldMetadata = new HashMap<>();
    protected final Map<String, Set<String>> fieldOperators = new HashMap<>();
    protected final Map<String, Set<String>> fieldValues = new HashMap<>();
    protected final Set<String> securityValidatedFields = new HashSet<>();

    // Common operators
    protected static final Set<String> EQUALITY_OPERATORS = Set.of("=", "!=");
    protected static final Set<String> COMPARISON_OPERATORS = Set.of("=", "!=", ">", ">=", "<", "<=");
    protected static final Set<String> STRING_OPERATORS = Set.of("=", "!=", "LIKE", "NOT LIKE", "IN", "NOT IN");
    protected static final Set<String> DATE_OPERATORS = Set.of("=", "!=", ">", ">=", "<", "<=", "BETWEEN");

    /**
     * Initialize the module configuration
     * Subclasses should call this in their constructor
     */
    protected abstract void initializeConfiguration();

    @Override
    public Set<String> getValidFields() {
        return fieldMetadata.keySet();
    }

    @Override
    public Set<String> getValidOperators(String fieldName) {
        return fieldOperators.getOrDefault(fieldName, EQUALITY_OPERATORS);
    }

    @Override
    public Set<String> getValidValues(String fieldName) {
        return fieldValues.getOrDefault(fieldName, Set.of());
    }

    @Override
    public Map<String, FieldMetadata> getFieldMetadata() {
        return Collections.unmodifiableMap(fieldMetadata);
    }

    @Override
    public boolean requiresSecurityValidation(String fieldName) {
        return securityValidatedFields.contains(fieldName);
    }

    @Override
    public ValidationResult validateQueryParams(Map<String, Object> queryParams) {
        List<String> errors = new ArrayList<>();
        List<String> warnings = new ArrayList<>();

        for (Map.Entry<String, Object> entry : queryParams.entrySet()) {
            String fieldName = entry.getKey();
            Object value = entry.getValue();

            // Skip special query options
            if (isQueryOption(fieldName)) {
                continue;
            }

            // Validate field exists
            if (!getValidFields().contains(fieldName)) {
                errors.add("Invalid field: " + fieldName);
                continue;
            }

            // Validate field value
            ValidationResult fieldResult = validateFieldValue(fieldName, value);
            errors.addAll(fieldResult.getErrors());
            warnings.addAll(fieldResult.getWarnings());
        }

        return new ValidationResult(errors.isEmpty(), errors, warnings);
    }

    @Override
    public Map<String, Object> transformQueryParams(Map<String, Object> queryParams) {
        Map<String, Object> transformed = new HashMap<>(queryParams);

        for (Map.Entry<String, Object> entry : new HashMap<>(transformed).entrySet()) {
            String fieldName = entry.getKey();
            Object value = entry.getValue();

            // Transform field-specific values
            Object transformedValue = transformFieldValue(fieldName, value);
            if (transformedValue != value) {
                transformed.put(fieldName, transformedValue);
            }
        }

        return transformed;
    }

    /**
     * Check if a field name is a query option (not a data field)
     */
    protected boolean isQueryOption(String fieldName) {
        return fieldName.startsWith("show") || 
               fieldName.startsWith("limit") || 
               fieldName.equals("orderBy") ||
               fieldName.equals("sortDirection");
    }

    /**
     * Validate a specific field value
     */
    protected ValidationResult validateFieldValue(String fieldName, Object value) {
        List<String> errors = new ArrayList<>();
        List<String> warnings = new ArrayList<>();

        if (value == null) {
            return ValidationResult.success();
        }

        // Handle complex value objects (with operator)
        if (value instanceof Map) {
            @SuppressWarnings("unchecked")
            Map<String, Object> valueMap = (Map<String, Object>) value;
            String operator = (String) valueMap.get("operator");
            Object actualValue = valueMap.get("value");

            if (operator != null && !getValidOperators(fieldName).contains(operator)) {
                errors.add("Invalid operator '" + operator + "' for field '" + fieldName + "'");
            }

            if (actualValue != null) {
                ValidationResult valueResult = validateSingleValue(fieldName, actualValue);
                errors.addAll(valueResult.getErrors());
                warnings.addAll(valueResult.getWarnings());
            }
        } else {
            ValidationResult valueResult = validateSingleValue(fieldName, value);
            errors.addAll(valueResult.getErrors());
            warnings.addAll(valueResult.getWarnings());
        }

        return new ValidationResult(errors.isEmpty(), errors, warnings);
    }

    /**
     * Validate a single field value
     */
    protected ValidationResult validateSingleValue(String fieldName, Object value) {
        List<String> errors = new ArrayList<>();
        List<String> warnings = new ArrayList<>();

        FieldMetadata metadata = fieldMetadata.get(fieldName);
        if (metadata == null) {
            return ValidationResult.success();
        }

        // Check constrained values
        Set<String> validValues = getValidValues(fieldName);
        if (!validValues.isEmpty() && !validValues.contains(value.toString())) {
            errors.add("Invalid value '" + value + "' for field '" + fieldName + 
                      "'. Valid values: " + validValues);
        }

        // Type-specific validation
        String dataType = metadata.getDataType();
        if (!validateDataType(value, dataType)) {
            errors.add("Invalid data type for field '" + fieldName + 
                      "'. Expected: " + dataType + ", Got: " + value.getClass().getSimpleName());
        }

        return new ValidationResult(errors.isEmpty(), errors, warnings);
    }

    /**
     * Validate data type compatibility
     */
    protected boolean validateDataType(Object value, String expectedType) {
        if (value == null) return true;

        switch (expectedType.toLowerCase()) {
            case "string":
                return value instanceof String;
            case "integer":
            case "int":
                return value instanceof Integer || value instanceof Long || 
                       (value instanceof String && isInteger((String) value));
            case "decimal":
            case "double":
                return value instanceof Number || 
                       (value instanceof String && isNumeric((String) value));
            case "boolean":
                return value instanceof Boolean || 
                       (value instanceof String && isBooleanString((String) value));
            case "date":
            case "datetime":
                return value instanceof Date || value instanceof java.time.LocalDateTime ||
                       (value instanceof String && isDateString((String) value));
            default:
                return true; // Unknown type, assume valid
        }
    }

    /**
     * Transform field-specific values
     */
    protected Object transformFieldValue(String fieldName, Object value) {
        // Default implementation - no transformation
        // Subclasses can override for specific transformations
        return value;
    }

    /**
     * Helper method to check if string is an integer
     */
    protected boolean isInteger(String str) {
        try {
            Integer.parseInt(str);
            return true;
        } catch (NumberFormatException e) {
            return false;
        }
    }

    /**
     * Helper method to check if string is numeric
     */
    protected boolean isNumeric(String str) {
        try {
            Double.parseDouble(str);
            return true;
        } catch (NumberFormatException e) {
            return false;
        }
    }

    /**
     * Helper method to check if string is a boolean
     */
    protected boolean isBooleanString(String str) {
        return "true".equalsIgnoreCase(str) || "false".equalsIgnoreCase(str) ||
               "1".equals(str) || "0".equals(str);
    }

    /**
     * Helper method to check if string is a date
     */
    protected boolean isDateString(String str) {
        // Simple date format validation - could be enhanced
        return str.matches("\\d{4}-\\d{2}-\\d{2}.*") || 
               str.matches("\\d{2}/\\d{2}/\\d{4}.*") ||
               str.toUpperCase().contains("TODAY") ||
               str.toUpperCase().contains("YESTERDAY") ||
               str.toUpperCase().contains("LAST_WEEK") ||
               str.toUpperCase().contains("LAST_MONTH");
    }

    /**
     * Helper method to add field metadata
     */
    protected void addField(String fieldName, String displayName, String description, 
                          String dataType, boolean required, boolean searchable, String uiComponent) {
        fieldMetadata.put(fieldName, new FieldMetadata(displayName, description, dataType, 
                                                      required, searchable, uiComponent));
    }

    /**
     * Helper method to set field operators
     */
    protected void setFieldOperators(String fieldName, Set<String> operators) {
        fieldOperators.put(fieldName, operators);
    }

    /**
     * Helper method to set field values
     */
    protected void setFieldValues(String fieldName, Set<String> values) {
        fieldValues.put(fieldName, values);
    }

    /**
     * Helper method to mark field for security validation
     */
    protected void requireSecurityValidation(String fieldName) {
        securityValidatedFields.add(fieldName);
    }
}