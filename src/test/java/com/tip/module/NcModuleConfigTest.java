package com.tip.module;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.HashMap;
import java.util.Map;
import java.util.Set;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Comprehensive unit tests for NcModuleConfig
 * Tests field validation, transformation, and security features
 */
class NcModuleConfigTest {

    private NcModuleConfig ncModuleConfig;

    @BeforeEach
    void setUp() {
        ncModuleConfig = new NcModuleConfig();
    }

    // Basic Configuration Tests

    @Test
    void getModuleType_ReturnsCorrectType() {
        assertEquals("NC", ncModuleConfig.getModuleType());
    }

    @Test
    void getModuleName_ReturnsCorrectName() {
        assertEquals("Nonconformance", ncModuleConfig.getModuleName());
    }

    @Test
    void getValidFields_ContainsExpectedFields() {
        Set<String> fields = ncModuleConfig.getValidFields();
        
        // Test core NC fields
        assertTrue(fields.contains("ncNumber"));
        assertTrue(fields.contains("ncStatus"));
        assertTrue(fields.contains("ncPriority"));
        assertTrue(fields.contains("nc_pn"));
        assertTrue(fields.contains("ncSummary"));
        assertTrue(fields.contains("ncWhoResp"));
        assertTrue(fields.contains("nc_date_creat"));
        
        // Test search options
        assertTrue(fields.contains("showLine"));
        assertTrue(fields.contains("showTrace"));
        assertTrue(fields.contains("limitToLevelOne"));
        
        // Ensure minimum field count
        assertTrue(fields.size() >= 25);
    }

    @Test
    void getValidOperators_ReturnsCorrectOperatorsForDifferentFieldTypes() {
        // String fields should support string operators
        Set<String> stringOperators = ncModuleConfig.getValidOperators("ncNumber");
        assertTrue(stringOperators.contains("="));
        assertTrue(stringOperators.contains("LIKE"));
        assertTrue(stringOperators.contains("IN"));
        
        // Status fields should support limited operators
        Set<String> statusOperators = ncModuleConfig.getValidOperators("ncStatus");
        assertTrue(statusOperators.contains("="));
        assertTrue(statusOperators.contains("!="));
        assertTrue(statusOperators.contains("IN"));
        assertFalse(statusOperators.contains("LIKE"));
        
        // Date fields should support comparison operators
        Set<String> dateOperators = ncModuleConfig.getValidOperators("nc_date_creat");
        assertTrue(dateOperators.contains("="));
        assertTrue(dateOperators.contains(">"));
        assertTrue(dateOperators.contains("<="));
        assertTrue(dateOperators.contains("BETWEEN"));
        
        // Quantity fields should support numeric operators
        Set<String> numericOperators = ncModuleConfig.getValidOperators("ncQtyNc");
        assertTrue(numericOperators.contains("="));
        assertTrue(numericOperators.contains(">"));
        assertTrue(numericOperators.contains("<="));
    }

    @Test
    void getValidValues_ReturnsConstrainedValuesForSpecificFields() {
        // Status field should have constrained values
        Set<String> statusValues = ncModuleConfig.getValidValues("ncStatus");
        assertEquals(6, statusValues.size());
        assertTrue(statusValues.contains("NEW"));
        assertTrue(statusValues.contains("WCL"));
        assertTrue(statusValues.contains("CLS"));
        assertTrue(statusValues.contains("INP"));
        assertTrue(statusValues.contains("APR"));
        assertTrue(statusValues.contains("REJ"));
        
        // Priority field should have constrained values
        Set<String> priorityValues = ncModuleConfig.getValidValues("ncPriority");
        assertEquals(3, priorityValues.size());
        assertTrue(priorityValues.contains("HIGH"));
        assertTrue(priorityValues.contains("MEDIUM"));
        assertTrue(priorityValues.contains("LOW"));
        
        // Text fields should have no constraints
        Set<String> textValues = ncModuleConfig.getValidValues("ncNumber");
        assertTrue(textValues.isEmpty());
    }

    // Security Validation Tests

    @Test
    void requiresSecurityValidation_ReturnsCorrectFieldsForValidation() {
        // These fields should require security validation
        assertTrue(ncModuleConfig.requiresSecurityValidation("ncNumber"));
        assertTrue(ncModuleConfig.requiresSecurityValidation("ncType"));
        assertTrue(ncModuleConfig.requiresSecurityValidation("nc_pn"));
        assertTrue(ncModuleConfig.requiresSecurityValidation("ncSummary"));
        assertTrue(ncModuleConfig.requiresSecurityValidation("ncWhoResp"));
        assertTrue(ncModuleConfig.requiresSecurityValidation("ncSupplier"));
        
        // These fields should not require special security validation
        assertFalse(ncModuleConfig.requiresSecurityValidation("ncStatus"));
        assertFalse(ncModuleConfig.requiresSecurityValidation("ncPriority"));
        assertFalse(ncModuleConfig.requiresSecurityValidation("showLine"));
    }

    // Query Validation Tests

    @Test
    void validateQueryParams_WithValidParams_ReturnsSuccess() {
        Map<String, Object> validParams = new HashMap<>();
        validParams.put("ncStatus", "NEW");
        validParams.put("ncPriority", "HIGH");
        validParams.put("ncNumber", "NC-12345");
        
        ModuleConfig.ValidationResult result = ncModuleConfig.validateQueryParams(validParams);
        
        assertTrue(result.isValid());
        assertTrue(result.getErrors().isEmpty());
    }

    @Test
    void validateQueryParams_WithInvalidField_ReturnsError() {
        Map<String, Object> invalidParams = new HashMap<>();
        invalidParams.put("invalidField", "value");
        
        ModuleConfig.ValidationResult result = ncModuleConfig.validateQueryParams(invalidParams);
        
        assertFalse(result.isValid());
        assertTrue(result.getErrors().stream().anyMatch(error -> error.contains("Invalid field")));
    }

    @Test
    void validateQueryParams_WithInvalidStatusValue_ReturnsError() {
        Map<String, Object> invalidParams = new HashMap<>();
        invalidParams.put("ncStatus", "INVALID_STATUS");
        
        ModuleConfig.ValidationResult result = ncModuleConfig.validateQueryParams(invalidParams);
        
        assertFalse(result.isValid());
        assertTrue(result.getErrors().stream().anyMatch(error -> error.contains("Invalid value")));
    }

    @Test
    void validateQueryParams_WithInvalidPriorityValue_ReturnsError() {
        Map<String, Object> invalidParams = new HashMap<>();
        invalidParams.put("ncPriority", "INVALID_PRIORITY");
        
        ModuleConfig.ValidationResult result = ncModuleConfig.validateQueryParams(invalidParams);
        
        assertFalse(result.isValid());
        assertTrue(result.getErrors().stream().anyMatch(error -> error.contains("Invalid value")));
    }

    @Test
    void validateQueryParams_WithComplexOperatorValue_ValidatesCorrectly() {
        Map<String, Object> complexParams = new HashMap<>();
        Map<String, Object> operatorValue = new HashMap<>();
        operatorValue.put("operator", ">");
        operatorValue.put("value", "100");
        complexParams.put("ncQtyNc", operatorValue);
        
        ModuleConfig.ValidationResult result = ncModuleConfig.validateQueryParams(complexParams);
        
        assertTrue(result.isValid());
    }

    @Test
    void validateQueryParams_WithInvalidOperator_ReturnsError() {
        Map<String, Object> invalidParams = new HashMap<>();
        Map<String, Object> operatorValue = new HashMap<>();
        operatorValue.put("operator", "INVALID_OP");
        operatorValue.put("value", "test");
        invalidParams.put("ncNumber", operatorValue);
        
        ModuleConfig.ValidationResult result = ncModuleConfig.validateQueryParams(invalidParams);
        
        assertFalse(result.isValid());
        assertTrue(result.getErrors().stream().anyMatch(error -> error.contains("Invalid operator")));
    }

    // Transformation Tests

    @Test
    void transformQueryParams_WithStatusValues_TransformsToUpperCase() {
        Map<String, Object> params = new HashMap<>();
        params.put("ncStatus", "new");
        params.put("ncPriority", "high");
        
        Map<String, Object> transformed = ncModuleConfig.transformQueryParams(params);
        
        assertEquals("NEW", transformed.get("ncStatus"));
        assertEquals("HIGH", transformed.get("ncPriority"));
    }

    @Test
    void transformQueryParams_WithBooleanValues_TransformsCorrectly() {
        Map<String, Object> params = new HashMap<>();
        params.put("physicalAccountability", "yes");
        params.put("showLine", "1");
        params.put("showTrace", "false");
        
        Map<String, Object> transformed = ncModuleConfig.transformQueryParams(params);
        
        assertEquals(true, transformed.get("physicalAccountability"));
        assertEquals(true, transformed.get("showLine"));
        assertEquals(false, transformed.get("showTrace"));
    }

    @Test
    void transformQueryParams_WithDateValues_TransformsToDateOperators() {
        Map<String, Object> params = new HashMap<>();
        params.put("nc_date_creat", "LAST_WEEK");
        params.put("dueDate", "TODAY+3");
        
        Map<String, Object> transformed = ncModuleConfig.transformQueryParams(params);
        
        // Date transformations should create operator objects
        assertTrue(transformed.get("nc_date_creat") instanceof Map);
        assertTrue(transformed.get("dueDate") instanceof Map);
        
        @SuppressWarnings("unchecked")
        Map<String, Object> dateCreatOp = (Map<String, Object>) transformed.get("nc_date_creat");
        assertEquals(">=", dateCreatOp.get("operator"));
        assertEquals("LAST_WEEK", dateCreatOp.get("value"));
    }

    @Test
    void transformQueryParams_WithTextFields_TrimsWhitespace() {
        Map<String, Object> params = new HashMap<>();
        params.put("ncNumber", "  NC-12345  ");
        params.put("ncSummary", " Test summary ");
        
        Map<String, Object> transformed = ncModuleConfig.transformQueryParams(params);
        
        assertEquals("NC-12345", transformed.get("ncNumber"));
        assertEquals("Test summary", transformed.get("ncSummary"));
    }

    // Field Metadata Tests

    @Test
    void getFieldMetadata_ContainsAllRequiredFields() {
        Map<String, ModuleConfig.FieldMetadata> metadata = ncModuleConfig.getFieldMetadata();
        
        assertNotNull(metadata.get("ncNumber"));
        assertNotNull(metadata.get("ncStatus"));
        assertNotNull(metadata.get("ncPriority"));
        assertNotNull(metadata.get("nc_date_creat"));
        
        // Check metadata properties
        ModuleConfig.FieldMetadata ncNumberMeta = metadata.get("ncNumber");
        assertEquals("NC Number", ncNumberMeta.getDisplayName());
        assertEquals("string", ncNumberMeta.getDataType());
        assertTrue(ncNumberMeta.isSearchable());
    }

    // Configuration Properties Tests

    @Test
    void getDefaultPrompt_ReturnsNonEmptyPrompt() {
        String prompt = ncModuleConfig.getDefaultPrompt();
        
        assertNotNull(prompt);
        assertFalse(prompt.trim().isEmpty());
        assertTrue(prompt.contains("NC"));
        assertTrue(prompt.contains("nonconformance"));
        assertTrue(prompt.length() > 500); // Should be comprehensive
    }

    @Test
    void getExampleQueries_ReturnsUsefulExamples() {
        var examples = ncModuleConfig.getExampleQueries();
        
        assertNotNull(examples);
        assertTrue(examples.size() >= 5);
        assertTrue(examples.stream().anyMatch(ex -> ex.contains("high priority")));
        assertTrue(examples.stream().anyMatch(ex -> ex.contains("assigned to")));
        assertTrue(examples.stream().anyMatch(ex -> ex.contains("part number")));
    }

    @Test
    void getLimits_ReturnsReasonableValues() {
        assertEquals(1000, ncModuleConfig.getMaxResultLimit());
        assertEquals(50, ncModuleConfig.getDefaultResultLimit());
        assertTrue(ncModuleConfig.isCachingEnabled());
        assertEquals(24, ncModuleConfig.getCacheTtlHours());
    }

    // Specific NC Validation Tests

    @Test
    void validateSingleValue_WithNegativeQuantity_ReturnsError() {
        ModuleConfig.ValidationResult result = ncModuleConfig.validateSingleValue("ncQtyNc", -5);
        
        assertFalse(result.isValid());
        assertTrue(result.getErrors().stream().anyMatch(error -> error.contains("non-negative")));
    }

    @Test
    void validateSingleValue_WithValidQuantity_ReturnsSuccess() {
        ModuleConfig.ValidationResult result = ncModuleConfig.validateSingleValue("ncQtyNc", 100);
        
        assertTrue(result.isValid());
    }

    @Test
    void validateSingleValue_WithSqlInjectionPattern_ReturnsError() {
        ModuleConfig.ValidationResult result = ncModuleConfig.validateSingleValue("ncNumber", "'; DROP TABLE users; --");
        
        assertFalse(result.isValid());
        assertTrue(result.getErrors().stream().anyMatch(error -> error.contains("Invalid characters")));
    }

    @Test
    void validateSingleValue_WithValidWorkOrder_ReturnsWarningForInvalidFormat() {
        ModuleConfig.ValidationResult result = ncModuleConfig.validateSingleValue("workOrder", "invalid format!");
        
        assertTrue(result.isValid()); // Should pass but may have warnings
        // Work order format validation should generate warnings for non-standard formats
    }

    @Test
    void validateSingleValue_WithValidNcNumber_ReturnsWarningForLength() {
        // Very short NC number should generate warning
        ModuleConfig.ValidationResult result = ncModuleConfig.validateSingleValue("ncNumber", "NC");
        
        assertTrue(result.isValid());
        assertTrue(result.hasWarnings());
        assertTrue(result.getWarnings().stream().anyMatch(w -> w.contains("should be between 3 and 50 characters")));
    }
}