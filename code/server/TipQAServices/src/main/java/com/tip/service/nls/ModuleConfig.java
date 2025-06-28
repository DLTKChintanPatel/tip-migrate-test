package com.tip.service.nls;

import java.text.ParseException;
import java.util.Map;
import java.util.Set;

/**
 * Interface for module-specific Natural Language Search configuration
 * 
 * This interface defines the contract for implementing NLS support for different
 * TIP modules (e.g., NC, IP, DM). Each module implementation provides:
 * - Module-specific AI system prompts
 * - AI response parsing logic
 * - Query parameter conversion to module-specific formats
 * - Security validation rules
 * - Business rule validation
 * 
 * @author Backend Core Services Agent
 * @version 1.0
 */
public interface ModuleConfig {
    
    /**
     * Get the unique module type identifier
     * 
     * This should return a short, uppercase string identifying the module
     * (e.g., "NC" for Nonconformance, "IP" for Inspection Process, "DM" for Document Management)
     * 
     * @return the module type identifier
     */
    String getModuleType();
    
    /**
     * Get the AI system prompt for this module with user context
     * 
     * The system prompt should:
     * - Explain the module's domain and available fields
     * - Provide clear examples of natural language queries
     * - Specify the expected JSON response format
     * - Include user-specific context like userId and businessUnit
     * 
     * @param userId the current user ID for personalization
     * @param businessUnit the current business unit for context (can be null)
     * @return the complete system prompt text
     */
    String getSystemPrompt(String userId, String businessUnit);
    
    /**
     * Parse AI response JSON into structured parameters
     * 
     * This method should:
     * - Clean any markdown formatting from the AI response
     * - Parse the JSON content into a Map structure
     * - Validate that all returned fields are allowed for this module
     * - Handle parsing errors gracefully
     * 
     * @param aiResponse the raw JSON response from the AI service
     * @return a Map containing the parsed query parameters
     * @throws ParseException if the response cannot be parsed or contains invalid data
     */
    Map<String, Object> parseAiResponse(String aiResponse) throws ParseException;
    
    /**
     * Convert parsed parameters to module-specific query object
     * 
     * This method transforms the generic parameter map into the specific
     * query object format expected by the module (e.g., QueryRequestDTO for NC module).
     * 
     * The conversion should:
     * - Map field names to module-specific column IDs
     * - Convert operators to module-specific operation IDs
     * - Handle special parameters (boolean flags, etc.)
     * - Build properly formatted JSON conditions
     * 
     * @param params the validated parameters from parseAiResponse
     * @return the module-specific query object ready for execution
     */
    Object convertToModuleQuery(Map<String, Object> params);
    
    /**
     * Get the set of field names allowed for this module
     * 
     * This is used for security validation to ensure that AI responses
     * only contain fields that are valid for the module.
     * 
     * @return immutable set of allowed field names
     */
    Set<String> getAllowedFields();
    
    /**
     * Get the set of operators allowed for this module
     * 
     * This is used for security validation to ensure that AI responses
     * only use operators that are safe and supported.
     * 
     * @return immutable set of allowed operators (e.g., "=", "!=", ">", "LIKE", etc.)
     */
    Set<String> getAllowedOperators();
    
    /**
     * Validate module-specific business rules
     * 
     * This method allows each module to implement custom validation logic
     * beyond basic field and operator validation. For example:
     * - Date range validation
     * - Status value validation
     * - Cross-field dependencies
     * - User permission checks
     * 
     * The default implementation does nothing, but modules can override
     * this to add specific validation logic.
     * 
     * @param params the parameters to validate
     * @throws IllegalArgumentException if business rules are violated
     */
    default void validateBusinessRules(Map<String, Object> params) {
        // Default implementation - no additional validation
        // Override in module implementations to add specific rules
    }
    
    /**
     * Get a human-readable description of this module
     * 
     * @return module description for documentation/logging
     */
    default String getModuleDescription() {
        return "Natural Language Search support for " + getModuleType() + " module";
    }
    
    /**
     * Get the version of this module configuration
     * 
     * This can be used for versioning and compatibility checking.
     * 
     * @return configuration version (defaults to "1.0")
     */
    default String getConfigVersion() {
        return "1.0";
    }
    
    /**
     * Check if this module supports caching
     * 
     * Some modules might want to disable caching for security or
     * data freshness reasons.
     * 
     * @return true if caching is supported (default), false otherwise
     */
    default boolean supportsCaching() {
        return true;
    }
    
    /**
     * Get the maximum query length supported by this module
     * 
     * Different modules might have different complexity limits.
     * 
     * @return maximum query length in characters (defaults to 500)
     */
    default int getMaxQueryLength() {
        return 500;
    }
    
    /**
     * Get module-specific rate limit (queries per hour per user)
     * 
     * This allows different modules to have different usage limits.
     * 
     * @return queries per hour limit (defaults to 100, 0 means unlimited)
     */
    default int getRateLimit() {
        return 100;
    }
    
    /**
     * Check if the module requires business unit context
     * 
     * Some modules might be global while others are business-unit specific.
     * 
     * @return true if business unit is required
     */
    default boolean requiresBusinessUnit() {
        return false;
    }
    
    /**
     * Get example queries for this module
     * 
     * These can be used in the UI to help users understand what
     * types of questions they can ask.
     * 
     * @return array of example natural language queries
     */
    default String[] getExampleQueries() {
        return new String[]{
            "Show records created today",
            "Find records assigned to me",
            "Show high priority items"
        };
    }
    
    /**
     * Get field mappings for documentation/help
     * 
     * This returns a map of natural language field names to their
     * technical field names for user reference.
     * 
     * @return map of display name to field name
     */
    default Map<String, String> getFieldMappings() {
        return Map.of();
    }
    
    /**
     * Validate a single field value
     * 
     * This method can be overridden to provide field-specific validation.
     * 
     * @param fieldName the field name
     * @param fieldValue the field value
     * @throws IllegalArgumentException if the field value is invalid
     */
    default void validateFieldValue(String fieldName, Object fieldValue) {
        // Default implementation - no validation
        // Override for field-specific validation
    }
    
    /**
     * Get the priority for this module configuration
     * 
     * If multiple configurations are found for the same module type,
     * the one with the highest priority will be used.
     * 
     * @return priority value (higher is better, defaults to 0)
     */
    default int getPriority() {
        return 0;
    }
    
    /**
     * Check if this module configuration is enabled
     * 
     * This allows for runtime enabling/disabling of modules.
     * 
     * @return true if enabled (default), false if disabled
     */
    default boolean isEnabled() {
        return true;
    }
}