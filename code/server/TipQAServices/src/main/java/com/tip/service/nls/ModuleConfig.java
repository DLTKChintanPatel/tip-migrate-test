package com.tip.service.nls;

import java.util.Map;
import java.util.Set;

/**
 * Interface for module-specific Natural Language Search configuration
 * Defines how each TIP module handles AI query processing and security validation
 * 
 * This interface enables the pragmatic modular architecture where each module
 * can provide its own implementation for query processing while maintaining
 * consistent security and validation patterns.
 * 
 * @author Agent 3 - Core Backend Services Agent
 * @version 1.0
 * @since 2025-06-28
 */
public interface ModuleConfig {

    /**
     * Get the module type identifier
     * 
     * @return module type code (e.g., "NC", "IP", "DM")
     */
    String getModuleType();

    /**
     * Get the system prompt for this module with user context
     * This method should retrieve the prompt from the database and replace
     * template variables with actual user and business unit information.
     * 
     * @param userId current user identifier
     * @param businessUnit current business unit context
     * @return formatted system prompt for AI processing
     */
    String getSystemPrompt(String userId, String businessUnit);

    /**
     * Parse AI response JSON into structured parameters
     * This method should clean and validate the AI response, converting it
     * into a structured Map that can be further processed.
     * 
     * @param aiResponse raw JSON response from AI service
     * @return parsed parameters map
     * @throws ParseException if response cannot be parsed
     */
    Map<String, Object> parseAiResponse(String aiResponse) throws ParseException;

    /**
     * Convert parsed parameters to module-specific query object
     * This method takes the validated parameters and converts them into
     * the specific query format expected by the module (e.g., QueryRequestDTO for NC).
     * 
     * @param params validated parameters from AI response
     * @return module-specific query object ready for execution
     */
    Object convertToModuleQuery(Map<String, Object> params);

    /**
     * Get allowed fields for security validation
     * Returns the set of field names that are permitted in queries for this module.
     * This is a critical security feature to prevent unauthorized data access.
     * 
     * @return set of allowed field names
     */
    Set<String> getAllowedFields();

    /**
     * Get allowed operators for security validation
     * Returns the set of operators that are permitted in queries for this module.
     * This prevents injection of dangerous SQL operators.
     * 
     * @return set of allowed operators (e.g., "=", "!=", ">", "LIKE")
     */
    Set<String> getAllowedOperators();

    /**
     * Validate module-specific business rules
     * This method allows each module to implement its own business logic
     * validation beyond the basic field and operator checks.
     * 
     * Default implementation does nothing - override if business rules are needed.
     * 
     * @param params query parameters to validate
     * @throws SecurityValidationException if business rules are violated
     */
    default void validateBusinessRules(Map<String, Object> params) throws SecurityValidationException {
        // Default implementation - no additional validation
    }

    /**
     * Get field to column ID mapping for query builder compatibility
     * This method returns a mapping from logical field names to the actual
     * column IDs used by the existing query builder infrastructure.
     * 
     * @return map of field names to column IDs
     */
    Map<String, Integer> getFieldColumnMap();

    /**
     * Get operator to operation ID mapping for query builder compatibility
     * This method returns a mapping from logical operators to the actual
     * operation IDs used by the existing query builder infrastructure.
     * 
     * @return map of operators to operation IDs
     */
    Map<String, Integer> getOperatorMap();

    /**
     * Validate field values for type safety and format
     * This method performs type checking and format validation on field values
     * to ensure they are appropriate for the target database fields.
     * 
     * Default implementation does basic validation - override for custom logic.
     * 
     * @param fieldName name of the field being validated
     * @param value value to validate
     * @return validated and potentially converted value
     * @throws SecurityValidationException if value is invalid
     */
    default Object validateFieldValue(String fieldName, Object value) throws SecurityValidationException {
        if (value == null) {
            return null;
        }

        // Basic validation - can be overridden by implementations
        if (value instanceof String) {
            String stringValue = (String) value;
            
            // Check for potentially dangerous characters
            if (stringValue.contains("'") || stringValue.contains("\"") || 
                stringValue.contains(";") || stringValue.contains("--")) {
                throw new SecurityValidationException("Invalid characters in field value: " + fieldName);
            }
            
            // Limit string length
            if (stringValue.length() > 1000) {
                throw new SecurityValidationException("Field value too long: " + fieldName);
            }
        }

        return value;
    }

    /**
     * Get default values for optional parameters
     * This method provides default values for parameters that are optional
     * in the query but may be needed for proper query execution.
     * 
     * @return map of parameter names to default values
     */
    default Map<String, Object> getDefaultParameters() {
        return Map.of();
    }

    /**
     * Get maximum allowed query complexity
     * This method returns the maximum number of conditions allowed in a query
     * to prevent overly complex queries that could impact performance.
     * 
     * @return maximum number of query conditions
     */
    default int getMaxQueryComplexity() {
        return 10; // Default limit of 10 conditions
    }

    /**
     * Check if a field supports a specific operator
     * This method allows fine-grained control over which operators are valid
     * for specific fields, enabling field-specific security rules.
     * 
     * @param fieldName name of the field
     * @param operator operator to check
     * @return true if the combination is allowed
     */
    default boolean isOperatorValidForField(String fieldName, String operator) {
        // Default implementation allows all permitted operators for all fields
        return getAllowedOperators().contains(operator);
    }

    /**
     * Get field data type for validation
     * This method returns the expected data type for a field to enable
     * proper type validation and conversion.
     * 
     * @param fieldName name of the field
     * @return data type (e.g., "STRING", "INTEGER", "DATE", "BOOLEAN")
     */
    default String getFieldDataType(String fieldName) {
        return "STRING"; // Default to string type
    }

    /**
     * Custom exception for module configuration errors
     */
    class ParseException extends Exception {
        public ParseException(String message) {
            super(message);
        }
        
        public ParseException(String message, Throwable cause) {
            super(message, cause);
        }
    }

    /**
     * Custom exception for security validation failures
     */
    class SecurityValidationException extends Exception {
        public SecurityValidationException(String message) {
            super(message);
        }
        
        public SecurityValidationException(String message, Throwable cause) {
            super(message, cause);
        }
    }
}