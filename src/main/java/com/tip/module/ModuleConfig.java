package com.tip.module;

import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * Interface for module-specific configuration and validation
 * Allows extending NLS functionality to different TIP modules
 */
public interface ModuleConfig {

    /**
     * Get the module type code (e.g., "NC", "IP", "DM")
     * @return module type identifier
     */
    String getModuleType();

    /**
     * Get the display name of the module
     * @return human-readable module name
     */
    String getModuleName();

    /**
     * Get all valid field names for this module
     * @return set of field names that can be used in queries
     */
    Set<String> getValidFields();

    /**
     * Get valid operators for a specific field
     * @param fieldName the field name
     * @return set of valid operators (e.g., "=", "!=", ">", "<", "LIKE")
     */
    Set<String> getValidOperators(String fieldName);

    /**
     * Get valid values for a specific field (if constrained)
     * @param fieldName the field name
     * @return set of valid values, or empty set if not constrained
     */
    Set<String> getValidValues(String fieldName);

    /**
     * Validate query parameters for this module
     * @param queryParams the query parameters to validate
     * @return validation result with any errors
     */
    ValidationResult validateQueryParams(Map<String, Object> queryParams);

    /**
     * Transform/sanitize query parameters before processing
     * @param queryParams the original query parameters
     * @return transformed query parameters
     */
    Map<String, Object> transformQueryParams(Map<String, Object> queryParams);

    /**
     * Get the default system prompt for this module
     * @return default prompt text
     */
    String getDefaultPrompt();

    /**
     * Get example queries for this module
     * @return list of example natural language queries
     */
    List<String> getExampleQueries();

    /**
     * Get field metadata for UI display
     * @return map of field names to their metadata
     */
    Map<String, FieldMetadata> getFieldMetadata();

    /**
     * Check if a field requires special security validation
     * @param fieldName the field name
     * @return true if field requires enhanced security checks
     */
    boolean requiresSecurityValidation(String fieldName);

    /**
     * Get the maximum number of results for this module
     * @return maximum result limit
     */
    int getMaxResultLimit();

    /**
     * Get the default number of results for this module
     * @return default result limit
     */
    int getDefaultResultLimit();

    /**
     * Check if caching is enabled for this module
     * @return true if caching is enabled
     */
    boolean isCachingEnabled();

    /**
     * Get cache TTL in hours for this module
     * @return cache time-to-live in hours
     */
    int getCacheTtlHours();

    /**
     * Validation result class
     */
    class ValidationResult {
        private final boolean valid;
        private final List<String> errors;
        private final List<String> warnings;

        public ValidationResult(boolean valid, List<String> errors, List<String> warnings) {
            this.valid = valid;
            this.errors = errors;
            this.warnings = warnings;
        }

        public static ValidationResult success() {
            return new ValidationResult(true, List.of(), List.of());
        }

        public static ValidationResult error(List<String> errors) {
            return new ValidationResult(false, errors, List.of());
        }

        public static ValidationResult warning(List<String> warnings) {
            return new ValidationResult(true, List.of(), warnings);
        }

        public boolean isValid() { return valid; }
        public List<String> getErrors() { return errors; }
        public List<String> getWarnings() { return warnings; }
        public boolean hasErrors() { return !errors.isEmpty(); }
        public boolean hasWarnings() { return !warnings.isEmpty(); }
    }

    /**
     * Field metadata class for UI display
     */
    class FieldMetadata {
        private final String displayName;
        private final String description;
        private final String dataType;
        private final boolean required;
        private final boolean searchable;
        private final String uiComponent;

        public FieldMetadata(String displayName, String description, String dataType, 
                           boolean required, boolean searchable, String uiComponent) {
            this.displayName = displayName;
            this.description = description;
            this.dataType = dataType;
            this.required = required;
            this.searchable = searchable;
            this.uiComponent = uiComponent;
        }

        public String getDisplayName() { return displayName; }
        public String getDescription() { return description; }
        public String getDataType() { return dataType; }
        public boolean isRequired() { return required; }
        public boolean isSearchable() { return searchable; }
        public String getUiComponent() { return uiComponent; }
    }
}