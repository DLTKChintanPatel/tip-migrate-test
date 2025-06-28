package com.tip.service;

<<<<<<< HEAD
import com.tip.dto.nls.NlsRequest;
import com.tip.dto.nls.NlsResponse;
import com.tip.service.nls.ModuleConfig;
import com.tip.service.nls.NcModuleConfig;
import com.tip.service.nls.NlsSecurityValidator;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.BeforeEach;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.List;
import java.util.Map;
import java.util.Set;
=======
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tip.config.NlsConfigurationProperties;
import com.tip.dto.NlsQueryRequest;
import com.tip.dto.NlsQueryResponse;
import com.tip.entity.NlsHistory;
import com.tip.entity.NlsPrompt;
import com.tip.module.ModuleConfig;
import com.tip.module.NcModuleConfig;
import com.tip.repository.NlsHistoryRepository;
import com.tip.repository.NlsPromptRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;
>>>>>>> e2de7e1429808a5f6d1fe861b095a12a5721d5e9

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

/**
<<<<<<< HEAD
 * Test class for NlsService to verify core functionality.
 */
public class NlsServiceTest {
    
    @Mock
    private AiService aiService;
    
    @Mock
    private com.tip.repository.NlsHistoryRepository historyRepository;
    
    @Mock
    private com.tip.repository.NlsPromptRepository promptRepository;
    
    @Mock
    private NlsSecurityValidator securityValidator;
    
    private NlsService nlsService;
    private NcModuleConfig ncModuleConfig;
    
    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        
        // Create real NC module config for testing
        ncModuleConfig = new NcModuleConfig(promptRepository);
        List<ModuleConfig> moduleConfigs = List.of(ncModuleConfig);
        
        nlsService = new NlsService(
            aiService, 
            historyRepository, 
            promptRepository, 
            securityValidator, 
            moduleConfigs
        );
    }
    
    @Test
    void testServiceInitialization() {
        assertNotNull(nlsService);
        assertEquals(List.of("NC"), nlsService.getAvailableModules());
        assertTrue(nlsService.isModuleSupported("NC"));
        assertFalse(nlsService.isModuleSupported("INVALID"));
    }
    
    @Test
    void testNcModuleConfigFields() {
        assertEquals("NC", ncModuleConfig.getModuleType());
        
        Set<String> allowedFields = ncModuleConfig.getAllowedFields();
        assertTrue(allowedFields.contains("ncNumber"));
        assertTrue(allowedFields.contains("ncStatus"));
        assertTrue(allowedFields.contains("showLine"));
        
        Set<String> allowedOperators = ncModuleConfig.getAllowedOperators();
        assertTrue(allowedOperators.contains("="));
        assertTrue(allowedOperators.contains("!="));
        assertTrue(allowedOperators.contains("LIKE"));
    }
    
    @Test
    void testRequestValidation() {
        NlsRequest validRequest = new NlsRequest("Show high priority NCs", "NC", "123", "DEFAULT");
        assertDoesNotThrow(() -> validRequest.validate());
        
        NlsRequest invalidRequest = new NlsRequest("", "NC", "123", "DEFAULT");
        assertThrows(IllegalArgumentException.class, () -> invalidRequest.validate());
        
        NlsRequest invalidModule = new NlsRequest("test", "INVALID", "123", "DEFAULT");
        assertThrows(IllegalArgumentException.class, () -> invalidModule.validate());
    }
    
    @Test
    void testSecurityValidator() {
        Map<String, Object> validParams = Map.of(
            "ncStatus", "NEW",
            "ncPriority", "HIGH"
        );
        
        Set<String> allowedFields = Set.of("ncStatus", "ncPriority");
        Set<String> allowedOperators = Set.of("=", "!=");
        
        assertDoesNotThrow(() -> 
            securityValidator.validateQueryParams("NC", validParams, allowedFields, allowedOperators)
        );
    }
    
    @Test
    void testHealthStatus() {
        Map<String, Object> health = nlsService.getHealthStatus();
        assertNotNull(health);
        assertTrue(health.containsKey("availableModules"));
        assertTrue(health.containsKey("moduleCount"));
        assertEquals(1, health.get("moduleCount"));
    }
    
    @Test
    void testParseAiResponse() throws Exception {
        String validJson = """
            {
              "ncStatus": "NEW",
              "ncPriority": "HIGH"
            }
            """;
        
        Map<String, Object> parsed = ncModuleConfig.parseAiResponse(validJson);
        assertNotNull(parsed);
        assertEquals("NEW", parsed.get("ncStatus"));
        assertEquals("HIGH", parsed.get("ncPriority"));
    }
    
    @Test
    void testParseAiResponseWithMarkdown() throws Exception {
        String jsonWithMarkdown = """
            ```json
            {
              "ncStatus": "NEW",
              "ncPriority": "HIGH"
            }
            ```
            """;
        
        Map<String, Object> parsed = ncModuleConfig.parseAiResponse(jsonWithMarkdown);
        assertNotNull(parsed);
        assertEquals("NEW", parsed.get("ncStatus"));
        assertEquals("HIGH", parsed.get("ncPriority"));
    }
    
    @Test
    void testBusinessRuleValidation() {
        Map<String, Object> validParams = Map.of(
            "ncStatus", "NEW"
        );
        
        assertDoesNotThrow(() -> ncModuleConfig.validateBusinessRules(validParams));
        
        Map<String, Object> invalidStatus = Map.of(
            "ncStatus", "INVALID_STATUS"
        );
        
        assertThrows(IllegalArgumentException.class, () -> 
            ncModuleConfig.validateBusinessRules(invalidStatus)
        );
=======
 * Comprehensive unit tests for NlsService
 * Tests all core functionality including caching, validation, and error handling
 */
@ExtendWith(MockitoExtension.class)
class NlsServiceTest {

    @Mock
    private NlsPromptRepository promptRepository;

    @Mock
    private NlsHistoryRepository historyRepository;

    @Mock
    private AiService aiService;

    @Mock
    private NlsSecurityValidator securityValidator;

    @Mock
    private NlsConfigurationProperties config;

    @Mock
    private Map<String, ModuleConfig> moduleConfigs;

    @Mock
    private ObjectMapper objectMapper;

    @InjectMocks
    private NlsService nlsService;

    private NlsQueryRequest testRequest;
    private NcModuleConfig ncModuleConfig;
    private NlsPrompt testPrompt;
    private NlsHistory testHistory;

    @BeforeEach
    void setUp() {
        // Setup test request
        testRequest = new NlsQueryRequest();
        testRequest.setQuestion("Show me high priority NCs created last week");
        testRequest.setModuleType("NC");
        testRequest.setUserId(1L);
        testRequest.setUseCache(true);

        // Setup NC module config
        ncModuleConfig = new NcModuleConfig();

        // Setup test prompt
        testPrompt = new NlsPrompt();
        testPrompt.setPromptId(1L);
        testPrompt.setModuleType("NC");
        testPrompt.setPromptText("Test system prompt");
        testPrompt.setIsActive(true);

        // Setup test history
        testHistory = new NlsHistory();
        testHistory.setHistoryId(1L);
        testHistory.setUserId(1L);
        testHistory.setModuleType("NC");
        testHistory.setQuestion("Test question");
        testHistory.setQuestionHash("abcd1234567890abcd1234567890abcd1234567890abcd1234567890abcd1234");
        testHistory.setQueryParams("{\"ncPriority\":\"HIGH\"}");
        testHistory.setLogDate(LocalDateTime.now());

        // Setup configuration mocks
        when(config.getSecurity()).thenReturn(createSecurityConfig());
        when(moduleConfigs.get("ncModuleConfig")).thenReturn(ncModuleConfig);
    }

    @Test
    void processQuery_WithValidRequest_ReturnsSuccessResponse() throws Exception {
        // Arrange
        when(securityValidator.validateQuery(anyString(), anyString())).thenReturn(true);
        when(promptRepository.findActivePromptByModuleType("NC")).thenReturn(Optional.of(testPrompt));
        
        AiService.AiResponse aiResponse = AiService.AiResponse.success(
            "{\"ncPriority\":\"HIGH\"}", "gpt-35-turbo", 50, 25, BigDecimal.valueOf(0.0012));
        when(aiService.generateResponse(anyString(), anyString())).thenReturn(aiResponse);
        
        Map<String, Object> queryParams = new HashMap<>();
        queryParams.put("ncPriority", "HIGH");
        when(objectMapper.readValue(anyString(), eq(Map.class))).thenReturn(queryParams);
        when(objectMapper.writeValueAsString(any())).thenReturn("{\"ncPriority\":\"HIGH\"}");
        
        when(historyRepository.save(any(NlsHistory.class))).thenReturn(testHistory);
        when(historyRepository.countByUserIdAndModuleTypeAndLogDateBetween(any(), any(), any(), any())).thenReturn(0L);

        // Act
        NlsQueryResponse response = nlsService.processQuery(testRequest);

        // Assert
        assertTrue(response.getSuccess());
        assertNotNull(response.getQueryParams());
        assertEquals("HIGH", response.getQueryParams().get("ncPriority"));
        assertEquals("gpt-35-turbo", response.getAiModel());
        assertEquals(Integer.valueOf(50), response.getPromptTokens());
        assertEquals(Integer.valueOf(25), response.getCompletionTokens());
        assertEquals(BigDecimal.valueOf(0.0012), response.getCost());
        assertNotNull(response.getProcessingTimeMs());

        // Verify interactions
        verify(securityValidator).validateQuery(testRequest.getQuestion(), testRequest.getModuleType());
        verify(aiService).generateResponse(anyString(), eq(testRequest.getQuestion()));
        verify(historyRepository).save(any(NlsHistory.class));
    }

    @Test
    void processQuery_WithSecurityViolation_ReturnsErrorResponse() {
        // Arrange
        when(securityValidator.validateQuery(anyString(), anyString())).thenReturn(false);

        // Act
        NlsQueryResponse response = nlsService.processQuery(testRequest);

        // Assert
        assertFalse(response.getSuccess());
        assertEquals("SECURITY_VIOLATION", response.getErrorCode());
        assertEquals("Query contains invalid or potentially harmful content", response.getError());

        // Verify that AI service was not called
        verify(aiService, never()).generateResponse(anyString(), anyString());
        verify(historyRepository, never()).save(any(NlsHistory.class));
    }

    @Test
    void processQuery_WithRateLimitExceeded_ReturnsErrorResponse() {
        // Arrange
        when(securityValidator.validateQuery(anyString(), anyString())).thenReturn(true);
        when(historyRepository.countByUserIdAndModuleTypeAndLogDateBetween(any(), any(), any(), any())).thenReturn(25L); // Exceed limit of 20

        // Act
        NlsQueryResponse response = nlsService.processQuery(testRequest);

        // Assert
        assertFalse(response.getSuccess());
        assertEquals("RATE_LIMIT_EXCEEDED", response.getErrorCode());
        assertEquals("Rate limit exceeded. Please try again later.", response.getError());
    }

    @Test
    void processQuery_WithInvalidModule_ReturnsErrorResponse() {
        // Arrange
        testRequest.setModuleType("INVALID");
        when(securityValidator.validateQuery(anyString(), anyString())).thenReturn(true);
        when(moduleConfigs.get("invalidModuleConfig")).thenReturn(null);

        // Act
        NlsQueryResponse response = nlsService.processQuery(testRequest);

        // Assert
        assertFalse(response.getSuccess());
        assertEquals("INVALID_MODULE", response.getErrorCode());
        assertEquals("Unsupported module type: INVALID", response.getError());
    }

    @Test
    void processQuery_WithMissingPrompt_ReturnsErrorResponse() {
        // Arrange
        when(securityValidator.validateQuery(anyString(), anyString())).thenReturn(true);
        when(promptRepository.findActivePromptByModuleType("NC")).thenReturn(Optional.empty());

        // Act
        NlsQueryResponse response = nlsService.processQuery(testRequest);

        // Assert
        assertFalse(response.getSuccess());
        assertEquals("NO_PROMPT", response.getErrorCode());
        assertEquals("No system prompt configured for module: NC", response.getError());
    }

    @Test
    void processQuery_WithAiServiceError_ReturnsErrorResponse() {
        // Arrange
        when(securityValidator.validateQuery(anyString(), anyString())).thenReturn(true);
        when(promptRepository.findActivePromptByModuleType("NC")).thenReturn(Optional.of(testPrompt));
        
        AiService.AiResponse aiResponse = AiService.AiResponse.error("AI service unavailable");
        when(aiService.generateResponse(anyString(), anyString())).thenReturn(aiResponse);

        // Act
        NlsQueryResponse response = nlsService.processQuery(testRequest);

        // Assert
        assertFalse(response.getSuccess());
        assertEquals("AI_ERROR", response.getErrorCode());
        assertEquals("AI service error: AI service unavailable", response.getError());
    }

    @Test
    void processQuery_WithInvalidAiResponse_ReturnsErrorResponse() throws Exception {
        // Arrange
        when(securityValidator.validateQuery(anyString(), anyString())).thenReturn(true);
        when(promptRepository.findActivePromptByModuleType("NC")).thenReturn(Optional.of(testPrompt));
        
        AiService.AiResponse aiResponse = AiService.AiResponse.success(
            "Invalid JSON", "gpt-35-turbo", 50, 25, BigDecimal.valueOf(0.0012));
        when(aiService.generateResponse(anyString(), anyString())).thenReturn(aiResponse);
        when(objectMapper.readValue(anyString(), eq(Map.class))).thenReturn(null);

        // Act
        NlsQueryResponse response = nlsService.processQuery(testRequest);

        // Assert
        assertFalse(response.getSuccess());
        assertEquals("INVALID_AI_RESPONSE", response.getErrorCode());
        assertEquals("Invalid AI response format", response.getError());
    }

    @Test
    void processQuery_WithValidationErrors_ReturnsErrorResponse() throws Exception {
        // Arrange
        when(securityValidator.validateQuery(anyString(), anyString())).thenReturn(true);
        when(promptRepository.findActivePromptByModuleType("NC")).thenReturn(Optional.of(testPrompt));
        
        AiService.AiResponse aiResponse = AiService.AiResponse.success(
            "{\"invalidField\":\"value\"}", "gpt-35-turbo", 50, 25, BigDecimal.valueOf(0.0012));
        when(aiService.generateResponse(anyString(), anyString())).thenReturn(aiResponse);
        
        Map<String, Object> queryParams = new HashMap<>();
        queryParams.put("invalidField", "value");
        when(objectMapper.readValue(anyString(), eq(Map.class))).thenReturn(queryParams);

        // Act
        NlsQueryResponse response = nlsService.processQuery(testRequest);

        // Assert
        assertFalse(response.getSuccess());
        assertEquals("VALIDATION_ERROR", response.getErrorCode());
        assertTrue(response.getError().contains("Invalid query parameters"));
    }

    @Test
    void processQuery_WithCachedResult_ReturnsCachedResponse() {
        // Arrange
        when(securityValidator.validateQuery(anyString(), anyString())).thenReturn(true);
        when(historyRepository.findCachedQuery(anyString(), eq(1L), eq("NC"))).thenReturn(Optional.of(testHistory));
        when(objectMapper.readValue(anyString(), eq(Map.class))).thenReturn(Map.of("ncPriority", "HIGH"));

        // Act
        NlsQueryResponse response = nlsService.processQuery(testRequest);

        // Assert
        assertTrue(response.getSuccess());
        assertTrue(response.getCached());
        assertEquals("HIGH", response.getQueryParams().get("ncPriority"));

        // Verify that AI service was not called for cached result
        verify(aiService, never()).generateResponse(anyString(), anyString());
    }

    @Test
    void findCachedQuery_WithValidParameters_ReturnsHistory() {
        // Arrange
        String questionHash = "test-hash";
        Long userId = 1L;
        String moduleType = "NC";
        when(historyRepository.findCachedQuery(questionHash, userId, moduleType)).thenReturn(Optional.of(testHistory));

        // Act
        Optional<NlsHistory> result = nlsService.findCachedQuery(questionHash, userId, moduleType);

        // Assert
        assertTrue(result.isPresent());
        assertEquals(testHistory, result.get());
        verify(historyRepository).findCachedQuery(questionHash, userId, moduleType);
    }

    @Test
    void calculateUserCost_WithValidParameters_ReturnsCorrectCost() {
        // Arrange
        Long userId = 1L;
        LocalDateTime startDate = LocalDateTime.now().minusDays(7);
        LocalDateTime endDate = LocalDateTime.now();
        BigDecimal expectedCost = BigDecimal.valueOf(10.50);
        
        when(historyRepository.calculateUserCost(userId, startDate, endDate)).thenReturn(expectedCost);

        // Act
        BigDecimal result = nlsService.calculateUserCost(userId, startDate, endDate);

        // Assert
        assertEquals(expectedCost, result);
        verify(historyRepository).calculateUserCost(userId, startDate, endDate);
    }

    @Test
    void cleanupOldHistory_WithValidRetentionDays_ReturnsDeletedCount() {
        // Arrange
        int retentionDays = 30;
        int expectedDeletedCount = 100;
        when(historyRepository.deleteOldHistory(any(LocalDateTime.class))).thenReturn(expectedDeletedCount);

        // Act
        int result = nlsService.cleanupOldHistory(retentionDays);

        // Assert
        assertEquals(expectedDeletedCount, result);
        verify(historyRepository).deleteOldHistory(any(LocalDateTime.class));
    }

    // Helper methods

    private NlsConfigurationProperties.Security createSecurityConfig() {
        NlsConfigurationProperties.Security security = new NlsConfigurationProperties.Security();
        NlsConfigurationProperties.Security.RateLimit rateLimit = new NlsConfigurationProperties.Security.RateLimit();
        rateLimit.setRequestsPerMinute(20);
        security.setRateLimit(rateLimit);
        return security;
>>>>>>> e2de7e1429808a5f6d1fe861b095a12a5721d5e9
    }
}