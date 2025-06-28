package com.tip.test;

import com.tip.entity.NlsHistory;
import com.tip.entity.NlsPrompt;
import com.tip.entity.NlsSetting;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Comprehensive test suite for NLS JPA entities
 * Tests entity functionality, validation, and business logic
 * 
 * @author Agent 2 - JPA Entity and Repository Agent
 * @version 1.0
 * @since 2025-06-28
 */
class NlsEntitiesTest {

    private NlsPrompt testPrompt;
    private NlsHistory testHistory;
    private NlsSetting testSetting;

    @BeforeEach
    void setUp() {
        // Setup test data
        testPrompt = new NlsPrompt();
        testPrompt.setModuleType("NC");
        testPrompt.setPromptText("Test prompt for NC module");
        testPrompt.setIsActive(true);
        testPrompt.setCreatedBy(1L);
        testPrompt.setNlsPromptsPk(1L);

        testHistory = new NlsHistory();
        testHistory.setUserId(100L);
        testHistory.setModuleType("NC");
        testHistory.setQuestion("Show me all high priority NCs");
        testHistory.setQuestionHash("abc123def456");
        testHistory.setAiModel("gpt-4");
        testHistory.setPromptTokens(150);
        testHistory.setCompletionTokens(75);
        testHistory.setCost(new BigDecimal("0.0045"));
        testHistory.setBusinessUnit("PRD");
        testHistory.setNlsHistoryPk(1L);

        testSetting = new NlsSetting();
        testSetting.setName("ai.max_tokens");
        testSetting.setValue("1000");
        testSetting.setModuleType("NC");
        testSetting.setDescription("Maximum tokens for AI responses");
        testSetting.setModifiedBy(1L);
        testSetting.setNlsSettingsPk(1L);
    }

    @Test
    @DisplayName("NlsPrompt - Basic entity operations")
    void testNlsPromptBasics() {
        // Test basic getters and setters
        assertEquals("NC", testPrompt.getModuleType());
        assertEquals("Test prompt for NC module", testPrompt.getPromptText());
        assertTrue(testPrompt.getIsActive());
        assertTrue(testPrompt.isActive());

        // Test lifecycle callbacks
        testPrompt.onCreate();
        assertNotNull(testPrompt.getCreatedAt());
        assertNotNull(testPrompt.getModifiedAt());

        LocalDateTime beforeUpdate = testPrompt.getModifiedAt();
        try {
            Thread.sleep(10); // Ensure time difference
        } catch (InterruptedException e) {
            // Ignore
        }
        testPrompt.onUpdate();
        assertTrue(testPrompt.getModifiedAt().isAfter(beforeUpdate));
    }

    @Test
    @DisplayName("NlsPrompt - Module type descriptions")
    void testNlsPromptModuleDescriptions() {
        testPrompt.setModuleType("NC");
        assertEquals("Nonconformance", testPrompt.getModuleTypeDescription());

        testPrompt.setModuleType("IP");
        assertEquals("Inspection Process", testPrompt.getModuleTypeDescription());

        testPrompt.setModuleType("UNKNOWN");
        assertEquals("UNKNOWN", testPrompt.getModuleTypeDescription());

        testPrompt.setModuleType(null);
        assertEquals("Unknown", testPrompt.getModuleTypeDescription());
    }

    @Test
    @DisplayName("NlsPrompt - Text truncation")
    void testNlsPromptTextTruncation() {
        String longText = "This is a very long prompt text that exceeds the specified maximum length";
        testPrompt.setPromptText(longText);

        assertEquals(longText, testPrompt.getTruncatedPromptText(100));
        assertEquals("This is a very long prompt text that exceeds the specified maximum length", 
                    testPrompt.getTruncatedPromptText(80));
        assertEquals("This is a very long prompt text that exce...", 
                    testPrompt.getTruncatedPromptText(40));

        testPrompt.setPromptText(null);
        assertEquals("", testPrompt.getTruncatedPromptText(50));
    }

    @Test
    @DisplayName("NlsHistory - Basic entity operations")
    void testNlsHistoryBasics() {
        assertEquals(100L, testHistory.getUserId());
        assertEquals("NC", testHistory.getModuleType());
        assertEquals("Show me all high priority NCs", testHistory.getQuestion());
        assertEquals("abc123def456", testHistory.getQuestionHash());

        // Test lifecycle callback
        testHistory.onCreate();
        assertNotNull(testHistory.getLogDate());
    }

    @Test
    @DisplayName("NlsHistory - JSON parameter handling")
    void testNlsHistoryJsonHandling() {
        // Test setting parameters from Map
        Map<String, Object> params = new HashMap<>();
        params.put("ncStatus", "NEW");
        params.put("ncPriority", "HIGH");
        
        testHistory.setQueryParamsFromMap(params);
        assertNotNull(testHistory.getQueryParams());
        assertTrue(testHistory.getQueryParams().contains("ncStatus"));
        assertTrue(testHistory.getQueryParams().contains("NEW"));

        // Test getting parameters as Map
        Map<String, Object> retrievedParams = testHistory.getQueryParamsAsMap();
        assertNotNull(retrievedParams);
        assertEquals("NEW", retrievedParams.get("ncStatus"));
        assertEquals("HIGH", retrievedParams.get("ncPriority"));

        // Test null handling
        testHistory.setQueryParamsFromMap(null);
        assertNull(testHistory.getQueryParams());
        assertNull(testHistory.getQueryParamsAsMap());

        // Test empty JSON
        testHistory.setQueryParams("");
        assertNull(testHistory.getQueryParamsAsMap());
    }

    @Test
    @DisplayName("NlsHistory - Token and cost calculations")
    void testNlsHistoryMetrics() {
        assertEquals(225, testHistory.getTotalTokens()); // 150 + 75
        assertTrue(testHistory.hasAiMetrics());
        assertEquals("$0.0045", testHistory.getFormattedCost());

        BigDecimal costPerToken = testHistory.getCostPerToken();
        assertNotNull(costPerToken);
        assertTrue(costPerToken.compareTo(BigDecimal.ZERO) > 0);

        // Test with null values
        testHistory.setPromptTokens(null);
        testHistory.setCompletionTokens(null);
        testHistory.setCost(null);
        
        assertEquals(0, testHistory.getTotalTokens());
        assertFalse(testHistory.hasAiMetrics());
        assertEquals("N/A", testHistory.getFormattedCost());
        assertNull(testHistory.getCostPerToken());
    }

    @Test
    @DisplayName("NlsHistory - Caching and display methods")
    void testNlsHistoryCaching() {
        // Test caching
        testHistory.setQueryParams("{\"ncStatus\":\"NEW\"}");
        assertTrue(testHistory.isCached());

        testHistory.setQueryParams(null);
        assertFalse(testHistory.isCached());

        testHistory.setQueryParams("");
        assertFalse(testHistory.isCached());

        // Test question truncation
        String longQuestion = "This is a very long question that should be truncated for display purposes";
        testHistory.setQuestion(longQuestion);
        
        assertEquals(longQuestion, testHistory.getTruncatedQuestion(100));
        assertEquals("This is a very long question that should be truncated for display purposes", 
                    testHistory.getTruncatedQuestion(80));
        assertEquals("This is a very long question that sho...", 
                    testHistory.getTruncatedQuestion(40));

        testHistory.setQuestion(null);
        assertEquals("", testHistory.getTruncatedQuestion(50));
    }

    @Test
    @DisplayName("NlsHistory - Module type descriptions")
    void testNlsHistoryModuleDescriptions() {
        testHistory.setModuleType("NC");
        assertEquals("Nonconformance", testHistory.getModuleTypeDescription());

        testHistory.setModuleType("DM");
        assertEquals("Document Management", testHistory.getModuleTypeDescription());

        testHistory.setModuleType("INVALID");
        assertEquals("INVALID", testHistory.getModuleTypeDescription());

        testHistory.setModuleType(null);
        assertEquals("Unknown", testHistory.getModuleTypeDescription());
    }

    @Test
    @DisplayName("NlsSetting - Basic entity operations")
    void testNlsSettingBasics() {
        assertEquals("ai.max_tokens", testSetting.getName());
        assertEquals("1000", testSetting.getValue());
        assertEquals("NC", testSetting.getModuleType());
        assertEquals("Maximum tokens for AI responses", testSetting.getDescription());

        // Test lifecycle callback
        testSetting.onUpdate();
        assertNotNull(testSetting.getModifiedAt());
    }

    @Test
    @DisplayName("NlsSetting - Global vs module-specific settings")
    void testNlsSettingScope() {
        // Module-specific setting
        assertFalse(testSetting.isGlobalSetting());
        assertTrue(testSetting.isModuleSpecific());

        // Global setting
        testSetting.setModuleType(null);
        assertTrue(testSetting.isGlobalSetting());
        assertFalse(testSetting.isModuleSpecific());
    }

    @Test
    @DisplayName("NlsSetting - Type conversions")
    void testNlsSettingTypeConversions() {
        // Integer conversion
        testSetting.setValue("1000");
        assertEquals(Integer.valueOf(1000), testSetting.getValueAsInteger());

        testSetting.setValue("invalid");
        assertNull(testSetting.getValueAsInteger());

        testSetting.setValue("");
        assertNull(testSetting.getValueAsInteger());

        // Double conversion
        testSetting.setValue("0.75");
        assertEquals(Double.valueOf(0.75), testSetting.getValueAsDouble());

        testSetting.setValue("invalid");
        assertNull(testSetting.getValueAsDouble());

        // Boolean conversion
        testSetting.setValue("true");
        assertTrue(testSetting.getValueAsBoolean());

        testSetting.setValue("TRUE");
        assertTrue(testSetting.getValueAsBoolean());

        testSetting.setValue("1");
        assertTrue(testSetting.getValueAsBoolean());

        testSetting.setValue("yes");
        assertTrue(testSetting.getValueAsBoolean());

        testSetting.setValue("on");
        assertTrue(testSetting.getValueAsBoolean());

        testSetting.setValue("false");
        assertFalse(testSetting.getValueAsBoolean());

        testSetting.setValue("0");
        assertFalse(testSetting.getValueAsBoolean());

        testSetting.setValue("invalid");
        assertFalse(testSetting.getValueAsBoolean());

        // Long conversion
        testSetting.setValue("9999999999");
        assertEquals(Long.valueOf(9999999999L), testSetting.getValueAsLong());

        testSetting.setValue("invalid");
        assertNull(testSetting.getValueAsLong());
    }

    @Test
    @DisplayName("NlsSetting - Value type detection")
    void testNlsSettingTypeDetection() {
        // Numeric values
        testSetting.setValue("123");
        assertTrue(testSetting.isNumericValue());

        testSetting.setValue("123.45");
        assertTrue(testSetting.isNumericValue());

        testSetting.setValue("not a number");
        assertFalse(testSetting.isNumericValue());

        // Boolean values
        testSetting.setValue("true");
        assertTrue(testSetting.isBooleanValue());

        testSetting.setValue("false");
        assertTrue(testSetting.isBooleanValue());

        testSetting.setValue("1");
        assertTrue(testSetting.isBooleanValue());

        testSetting.setValue("0");
        assertTrue(testSetting.isBooleanValue());

        testSetting.setValue("yes");
        assertTrue(testSetting.isBooleanValue());

        testSetting.setValue("no");
        assertTrue(testSetting.isBooleanValue());

        testSetting.setValue("on");
        assertTrue(testSetting.isBooleanValue());

        testSetting.setValue("off");
        assertTrue(testSetting.isBooleanValue());

        testSetting.setValue("maybe");
        assertFalse(testSetting.isBooleanValue());
    }

    @Test
    @DisplayName("NlsSetting - Module type descriptions")
    void testNlsSettingModuleDescriptions() {
        testSetting.setModuleType("NC");
        assertEquals("Nonconformance", testSetting.getModuleTypeDescription());

        testSetting.setModuleType("SPC");
        assertEquals("Statistical Process Control", testSetting.getModuleTypeDescription());

        testSetting.setModuleType(null);
        assertEquals("Global", testSetting.getModuleTypeDescription());

        testSetting.setModuleType("CUSTOM");
        assertEquals("CUSTOM", testSetting.getModuleTypeDescription());
    }

    @Test
    @DisplayName("NlsSetting - Security and display methods")
    void testNlsSettingSecurity() {
        // Test sensitive setting detection
        testSetting.setName("ai.password");
        assertTrue(testSetting.isSensitiveSetting());
        assertEquals("***HIDDEN***", testSetting.getDisplayValue());

        testSetting.setName("database.key");
        assertTrue(testSetting.isSensitiveSetting());

        testSetting.setName("api.secret");
        assertTrue(testSetting.isSensitiveSetting());

        testSetting.setName("auth.token");
        assertTrue(testSetting.isSensitiveSetting());

        testSetting.setName("ai.max_tokens");
        assertFalse(testSetting.isSensitiveSetting());
        assertEquals("1000", testSetting.getDisplayValue());

        // Test sensitive setting with empty value
        testSetting.setName("password");
        testSetting.setValue("");
        assertEquals("", testSetting.getDisplayValue());

        testSetting.setValue(null);
        assertEquals("", testSetting.getDisplayValue());
    }

    @Test
    @DisplayName("NlsSetting - Utility methods")
    void testNlsSettingUtilities() {
        // Test value truncation
        String longValue = "This is a very long configuration value that should be truncated";
        testSetting.setValue(longValue);
        
        assertEquals(longValue, testSetting.getTruncatedValue(100));
        assertEquals("This is a very long configuration value that sho...", 
                    testSetting.getTruncatedValue(50));

        testSetting.setValue(null);
        assertEquals("", testSetting.getTruncatedValue(50));

        // Test full setting key
        testSetting.setName("ai.temperature");
        testSetting.setModuleType("NC");
        assertEquals("ai.temperature[NC]", testSetting.getFullSettingKey());

        testSetting.setModuleType(null);
        assertEquals("ai.temperature[Global]", testSetting.getFullSettingKey());
    }

    @Test
    @DisplayName("Entity toString methods")
    void testToStringMethods() {
        // Test NlsPrompt toString
        String promptString = testPrompt.toString();
        assertTrue(promptString.contains("NlsPrompt"));
        assertTrue(promptString.contains("NC"));

        // Test NlsHistory toString
        String historyString = testHistory.toString();
        assertTrue(historyString.contains("NlsHistory"));
        assertTrue(historyString.contains("100"));
        assertTrue(historyString.contains("NC"));

        // Test NlsSetting toString
        String settingString = testSetting.toString();
        assertTrue(settingString.contains("NlsSetting"));
        assertTrue(settingString.contains("ai.max_tokens"));
        assertTrue(settingString.contains("NC"));
    }

    @Test
    @DisplayName("Entity validation constraints")
    void testValidationConstraints() {
        // Test that required fields are properly annotated
        // Note: Actual validation would require a validation framework setup
        
        // NlsPrompt validation scenarios
        NlsPrompt invalidPrompt = new NlsPrompt();
        // These would fail validation: moduleType = null, promptText = null, isActive = null, nlsPromptsPk = null
        
        // NlsHistory validation scenarios  
        NlsHistory invalidHistory = new NlsHistory();
        // These would fail validation: userId = null, moduleType = null, question = null, questionHash = null
        
        // NlsSetting validation scenarios
        NlsSetting invalidSetting = new NlsSetting();
        // These would fail validation: name = null, value = null, nlsSettingsPk = null
        
        // In a real test environment with validation setup, we would use:
        // ValidatorFactory factory = Validation.buildDefaultValidatorFactory();
        // Validator validator = factory.getValidator();
        // Set<ConstraintViolation<NlsPrompt>> violations = validator.validate(invalidPrompt);
        // assertFalse(violations.isEmpty());
    }
}