package com.tip.service.nls;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tip.entity.NlsPrompt;
import com.tip.repository.NlsPromptRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.text.ParseException;
import java.util.*;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class NcModuleConfigTest {

    @Mock
    private NlsPromptRepository promptRepository;

    @InjectMocks
    private NcModuleConfig ncModuleConfig;

    private ObjectMapper objectMapper;

    @BeforeEach
    void setUp() {
        objectMapper = new ObjectMapper();
        // Set up the module config with required dependencies
        ncModuleConfig = new NcModuleConfig(promptRepository);
    }

    @Test
    void testGetModuleType() {
        // When
        String moduleType = ncModuleConfig.getModuleType();

        // Then
        assertEquals("NC", moduleType);
    }

    @Test
    void testGetSystemPrompt_FromDatabase() {
        // Given
        String userId = "testuser";
        String businessUnit = "TEST_BU";
        String templatePrompt = "System prompt for user {{userId}} in {{businessUnit}}";
        
        NlsPrompt mockPrompt = new NlsPrompt();
        mockPrompt.setPromptText(templatePrompt);
        
        when(promptRepository.findActivePromptByModule("NC"))
                .thenReturn(Optional.of(mockPrompt));

        // When
        String result = ncModuleConfig.getSystemPrompt(userId, businessUnit);

        // Then
        assertEquals("System prompt for user testuser in TEST_BU", result);
    }

    @Test
    void testGetSystemPrompt_DefaultPrompt() {
        // Given
        String userId = "testuser";
        String businessUnit = "TEST_BU";
        
        when(promptRepository.findActivePromptByModule("NC"))
                .thenReturn(Optional.empty());

        // When
        String result = ncModuleConfig.getSystemPrompt(userId, businessUnit);

        // Then
        assertNotNull(result);
        assertTrue(result.contains("AI assistant"));
        assertTrue(result.contains("nonconformance"));
    }

    @Test
    void testParseAiResponse_ValidJson() throws ParseException {
        // Given
        String aiResponse = "{\"ncPriority\": \"HIGH\", \"ncStatus\": \"NEW\"}";

        // When
        Map<String, Object> result = ncModuleConfig.parseAiResponse(aiResponse);

        // Then
        assertNotNull(result);
        assertEquals("HIGH", result.get("ncPriority"));
        assertEquals("NEW", result.get("ncStatus"));
    }

    @Test
    void testParseAiResponse_JsonWithCodeBlocks() throws ParseException {
        // Given
        String aiResponse = "```json\n{\"ncPriority\": \"HIGH\", \"ncStatus\": \"NEW\"}\n```";

        // When
        Map<String, Object> result = ncModuleConfig.parseAiResponse(aiResponse);

        // Then
        assertNotNull(result);
        assertEquals("HIGH", result.get("ncPriority"));
        assertEquals("NEW", result.get("ncStatus"));
    }

    @Test
    void testParseAiResponse_JsonWithPlainCodeBlocks() throws ParseException {
        // Given
        String aiResponse = "```\n{\"ncPriority\": \"HIGH\", \"ncStatus\": \"NEW\"}\n```";

        // When
        Map<String, Object> result = ncModuleConfig.parseAiResponse(aiResponse);

        // Then
        assertNotNull(result);
        assertEquals("HIGH", result.get("ncPriority"));
        assertEquals("NEW", result.get("ncStatus"));
    }

    @Test
    void testParseAiResponse_InvalidJson() {
        // Given
        String aiResponse = "{invalid json}";

        // When & Then
        assertThrows(ParseException.class, () -> {
            ncModuleConfig.parseAiResponse(aiResponse);
        });
    }

    @Test
    void testParseAiResponse_ComplexStructure() throws ParseException {
        // Given
        String aiResponse = "{\n" +
                "  \"ncPriority\": \"HIGH\",\n" +
                "  \"nc_date_creat\": {\n" +
                "    \"operator\": \">=\",\n" +
                "    \"value\": \"LAST_WEEK\"\n" +
                "  },\n" +
                "  \"showTrace\": true\n" +
                "}";

        // When
        Map<String, Object> result = ncModuleConfig.parseAiResponse(aiResponse);

        // Then
        assertNotNull(result);
        assertEquals("HIGH", result.get("ncPriority"));
        assertTrue((Boolean) result.get("showTrace"));
        
        @SuppressWarnings("unchecked")
        Map<String, Object> dateCondition = (Map<String, Object>) result.get("nc_date_creat");
        assertEquals(">=", dateCondition.get("operator"));
        assertEquals("LAST_WEEK", dateCondition.get("value"));
    }

    @Test
    void testConvertToModuleQuery_SimpleFields() {
        // Given
        Map<String, Object> params = Map.of(
                "ncPriority", "HIGH",
                "ncStatus", "NEW"
        );

        // When
        Object result = ncModuleConfig.convertToModuleQuery(params);

        // Then
        assertNotNull(result);
        // Additional assertions would depend on the actual QueryRequestDTO structure
    }

    @Test
    void testConvertToModuleQuery_WithBooleanFields() {
        // Given
        Map<String, Object> params = Map.of(
                "ncPriority", "HIGH",
                "showLine", true,
                "showTrace", false,
                "limitToLevelOne", "true"
        );

        // When
        Object result = ncModuleConfig.convertToModuleQuery(params);

        // Then
        assertNotNull(result);
        // The actual implementation would set these boolean values on the QueryRequestDTO
    }

    @Test
    void testConvertToModuleQuery_ComplexConditions() {
        // Given
        Map<String, Object> dateCondition = Map.of(
                "operator", ">=",
                "value", "LAST_WEEK"
        );
        Map<String, Object> params = Map.of(
                "ncPriority", "HIGH",
                "nc_date_creat", dateCondition
        );

        // When
        Object result = ncModuleConfig.convertToModuleQuery(params);

        // Then
        assertNotNull(result);
        // The result should contain properly formatted conditions JSON
    }

    @Test
    void testGetAllowedFields() {
        // When
        Set<String> allowedFields = ncModuleConfig.getAllowedFields();

        // Then
        assertNotNull(allowedFields);
        assertFalse(allowedFields.isEmpty());
        assertTrue(allowedFields.contains("ncNumber"));
        assertTrue(allowedFields.contains("ncStatus"));
        assertTrue(allowedFields.contains("ncPriority"));
        assertTrue(allowedFields.contains("nc_pn"));
        assertTrue(allowedFields.contains("showLine"));
        assertTrue(allowedFields.contains("showTrace"));
    }

    @Test
    void testGetAllowedOperators() {
        // When
        Set<String> allowedOperators = ncModuleConfig.getAllowedOperators();

        // Then
        assertNotNull(allowedOperators);
        assertFalse(allowedOperators.isEmpty());
        assertTrue(allowedOperators.contains("="));
        assertTrue(allowedOperators.contains("!="));
        assertTrue(allowedOperators.contains("LIKE"));
        assertTrue(allowedOperators.contains("IN"));
        assertTrue(allowedOperators.contains("BETWEEN"));
    }

    @Test
    void testValidateBusinessRules_ValidStatus() {
        // Given
        Map<String, Object> params = Map.of("ncStatus", "NEW");

        // When & Then
        assertDoesNotThrow(() -> {
            ncModuleConfig.validateBusinessRules(params);
        });
    }

    @Test
    void testValidateBusinessRules_InvalidStatus() {
        // Given
        Map<String, Object> params = Map.of("ncStatus", "INVALID_STATUS");

        // When & Then
        assertThrows(IllegalArgumentException.class, () -> {
            ncModuleConfig.validateBusinessRules(params);
        });
    }

    @Test
    void testValidateBusinessRules_ValidStatusList() {
        // Given
        Map<String, Object> params = Map.of("ncStatus", Arrays.asList("NEW", "CLS", "WCL"));

        // When & Then
        assertDoesNotThrow(() -> {
            ncModuleConfig.validateBusinessRules(params);
        });
    }

    @Test
    void testValidateBusinessRules_InvalidStatusInList() {
        // Given
        Map<String, Object> params = Map.of("ncStatus", Arrays.asList("NEW", "INVALID", "CLS"));

        // When & Then
        assertThrows(IllegalArgumentException.class, () -> {
            ncModuleConfig.validateBusinessRules(params);
        });
    }

    @Test
    void testValidateBusinessRules_ValidDateExpression() {
        // Given
        Map<String, Object> dateCondition = Map.of(
                "operator", ">=",
                "value", "LAST_WEEK"
        );
        Map<String, Object> params = Map.of("nc_date_creat", dateCondition);

        // When & Then
        assertDoesNotThrow(() -> {
            ncModuleConfig.validateBusinessRules(params);
        });
    }

    @Test
    void testValidateBusinessRules_ValidIsoDate() {
        // Given
        Map<String, Object> dateCondition = Map.of(
                "operator", ">=",
                "value", "2023-01-01"
        );
        Map<String, Object> params = Map.of("nc_date_creat", dateCondition);

        // When & Then
        assertDoesNotThrow(() -> {
            ncModuleConfig.validateBusinessRules(params);
        });
    }

    @Test
    void testValidateBusinessRules_ValidRelativeDateExpression() {
        // Given
        Map<String, Object> dateCondition = Map.of(
                "operator", "<=",
                "value", "TODAY+3"
        );
        Map<String, Object> params = Map.of("nc_date_creat", dateCondition);

        // When & Then
        assertDoesNotThrow(() -> {
            ncModuleConfig.validateBusinessRules(params);
        });
    }

    @Test
    void testValidateBusinessRules_InvalidDateExpression() {
        // Given
        Map<String, Object> dateCondition = Map.of(
                "operator", ">=",
                "value", "INVALID_DATE"
        );
        Map<String, Object> params = Map.of("nc_date_creat", dateCondition);

        // When & Then
        assertThrows(IllegalArgumentException.class, () -> {
            ncModuleConfig.validateBusinessRules(params);
        });
    }

    @Test
    void testBuildConditionsJson_SimpleConditions() {
        // Given
        Map<String, Object> params = Map.of(
                "ncPriority", "HIGH",
                "ncStatus", "NEW"
        );

        // When
        String conditionsJson = invokePrivateMethod("buildConditionsJson", params);

        // Then
        assertNotNull(conditionsJson);
        assertTrue(conditionsJson.contains("\"relation\":\"AND\""));
        assertTrue(conditionsJson.contains("\"conditions\""));
    }

    @Test
    void testBuildConditionsJson_ComplexConditions() {
        // Given
        Map<String, Object> dateCondition = Map.of(
                "operator", ">=",
                "value", "LAST_WEEK"
        );
        Map<String, Object> params = Map.of(
                "ncPriority", "HIGH",
                "nc_date_creat", dateCondition
        );

        // When
        String conditionsJson = invokePrivateMethod("buildConditionsJson", params);

        // Then
        assertNotNull(conditionsJson);
        assertTrue(conditionsJson.contains("\"relation\":\"AND\""));
        assertTrue(conditionsJson.contains("\"conditions\""));
    }

    @Test
    void testFormatCriteriaValue_SingleValue() {
        // Given
        Object value = "HIGH";

        // When
        List<Object> result = invokePrivateMethod("formatCriteriaValue", value);

        // Then
        assertNotNull(result);
        assertEquals(1, result.size());
        assertEquals("HIGH", result.get(0));
    }

    @Test
    void testFormatCriteriaValue_Collection() {
        // Given
        Collection<String> value = Arrays.asList("NEW", "WCL", "CLS");

        // When
        List<Object> result = invokePrivateMethod("formatCriteriaValue", value);

        // Then
        assertNotNull(result);
        assertEquals(3, result.size());
        assertTrue(result.containsAll(value));
    }

    @Test
    void testFormatCriteriaValue_Array() {
        // Given
        String[] value = {"NEW", "WCL", "CLS"};

        // When
        List<Object> result = invokePrivateMethod("formatCriteriaValue", value);

        // Then
        assertNotNull(result);
        assertEquals(3, result.size());
        assertTrue(result.contains("NEW"));
        assertTrue(result.contains("WCL"));
        assertTrue(result.contains("CLS"));
    }

    @Test
    void testGetBooleanParam_BooleanValue() {
        // Given
        Map<String, Object> params = Map.of("showLine", true);

        // When
        Boolean result = invokePrivateMethod("getBooleanParam", params, "showLine", false);

        // Then
        assertTrue(result);
    }

    @Test
    void testGetBooleanParam_StringValue() {
        // Given
        Map<String, Object> params = Map.of("showLine", "true");

        // When
        Boolean result = invokePrivateMethod("getBooleanParam", params, "showLine", false);

        // Then
        assertTrue(result);
    }

    @Test
    void testGetBooleanParam_DefaultValue() {
        // Given
        Map<String, Object> params = new HashMap<>();

        // When
        Boolean result = invokePrivateMethod("getBooleanParam", params, "showLine", true);

        // Then
        assertTrue(result);
    }

    @Test
    void testValidateParsedResponse_ValidFields() {
        // Given
        Map<String, Object> parsed = Map.of(
                "ncPriority", "HIGH",
                "ncStatus", "NEW"
        );

        // When & Then
        assertDoesNotThrow(() -> {
            invokePrivateMethod("validateParsedResponse", parsed);
        });
    }

    @Test
    void testValidateParsedResponse_InvalidField() {
        // Given
        Map<String, Object> parsed = Map.of(
                "ncPriority", "HIGH",
                "invalidField", "value"
        );

        // When & Then
        assertThrows(ParseException.class, () -> {
            invokePrivateMethod("validateParsedResponse", parsed);
        });
    }

    // Helper methods for testing private methods
    @SuppressWarnings("unchecked")
    private <T> T invokePrivateMethod(String methodName, Object... args) {
        try {
            java.lang.reflect.Method method = null;
            Class<?>[] paramTypes = new Class[args.length];
            for (int i = 0; i < args.length; i++) {
                if (args[i] instanceof Map) {
                    paramTypes[i] = Map.class;
                } else if (args[i] instanceof String) {
                    paramTypes[i] = String.class;
                } else if (args[i] instanceof Boolean) {
                    paramTypes[i] = boolean.class;
                } else {
                    paramTypes[i] = args[i].getClass();
                }
            }
            
            method = NcModuleConfig.class.getDeclaredMethod(methodName, paramTypes);
            method.setAccessible(true);
            return (T) method.invoke(ncModuleConfig, args);
        } catch (Exception e) {
            if (e.getCause() instanceof RuntimeException) {
                throw (RuntimeException) e.getCause();
            } else if (e.getCause() instanceof ParseException) {
                throw new RuntimeException(e.getCause());
            }
            fail("Failed to invoke private method: " + methodName + " - " + e.getMessage());
            return null;
        }
    }
}