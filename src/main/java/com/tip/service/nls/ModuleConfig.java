package com.tip.service.nls;

import com.tip.exception.ParseException;

import java.util.Map;
import java.util.Set;

/**
 * Interface for module-specific Natural Language Search configuration.
 * Each TIP module (NC, IP, DM, etc.) implements this interface to provide
 * module-specific behavior for natural language query processing.
 */
public interface ModuleConfig {
    
    /**
     * Get the module type identifier (e.g., "NC", "IP", "DM")
     * @return the module type string
     */
    String getModuleType();
    
    /**
     * Get the system prompt for this module with user context.
     * The prompt should include instructions for the AI on how to process
     * natural language queries for this specific module.
     * 
     * @param userId the user making the request
     * @param businessUnit the user's business unit context
     * @return the formatted system prompt
     */
    String getSystemPrompt(String userId, String businessUnit);
    
    /**
     * Parse AI response JSON into structured parameters.
     * This method should handle JSON cleanup (removing markdown code blocks)
     * and validate the structure of the AI response.
     * 
     * @param aiResponse raw JSON response from AI service
     * @return parsed parameters map
     * @throws ParseException if the response cannot be parsed or is invalid
     */
    Map<String, Object> parseAiResponse(String aiResponse) throws ParseException;
    
    /**
     * Convert parsed parameters to module-specific query object.
     * This method transforms the generic parameter map into the specific
     * query object expected by the module (e.g., QueryRequestDTO for NC).
     * 
     * @param params validated parameters from AI response
     * @return module-specific query object
     */
    Object convertToModuleQuery(Map<String, Object> params);
    
    /**
     * Get the set of allowed fields for security validation.
     * Only fields in this set will be accepted from AI responses.
     * 
     * @return set of allowed field names
     */
    Set<String> getAllowedFields();
    
    /**
     * Get the set of allowed operators for security validation.
     * Only operators in this set will be accepted from AI responses.
     * 
     * @return set of allowed operator strings
     */
    Set<String> getAllowedOperators();
    
    /**
     * Validate module-specific business rules.
     * This method can be overridden to implement custom validation
     * logic specific to the module's business requirements.
     * 
     * @param params the parameters to validate
     * @throws IllegalArgumentException if validation fails
     */
    default void validateBusinessRules(Map<String, Object> params) {
        // Default implementation - override if needed
    }
    
    /**
     * Get the default cache TTL for this module in seconds.
     * Different modules may have different caching strategies.
     * 
     * @return cache TTL in seconds (default: 1 hour)
     */
    default int getCacheTtlSeconds() {
        return 3600; // 1 hour default
    }
    
    /**
     * Check if the module supports a specific feature.
     * This allows for feature flags and conditional functionality.
     * 
     * @param feature the feature to check
     * @return true if the feature is supported
     */
    default boolean supportsFeature(String feature) {
        return false; // Conservative default
    }
}