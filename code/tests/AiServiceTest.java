package com.tip.service;

import com.tip.dto.nls.AiResponse;
import com.tip.repository.NlsSettingRepository;
import com.tip.service.exception.AiServiceException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.ResourceAccessException;

import java.util.Map;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.when;

/**
 * Unit tests for AiService
 * Tests the enhanced Azure OpenAI integration with retry logic and monitoring
 * 
 * @author Agent 4 - AI Integration Agent
 * @version 1.0
 * @since 2025-06-28
 */
@ExtendWith(MockitoExtension.class)
public class AiServiceTest {

    @Mock
    private NlsSettingRepository settingRepository;

    private AiService aiService;

    @BeforeEach
    void setUp() {
        // Mock repository responses for default settings
        when(settingRepository.findSetting(anyString(), any())).thenReturn(Optional.empty());
        
        // Create AiService with test configuration
        aiService = new AiService(
            "test-api-key",
            "https://test.openai.azure.com",
            "test-deployment",
            settingRepository
        );
    }

    @Test
    void testConfigurationValidation() {
        // Test that configuration is properly validated
        Map<String, Object> config = aiService.getConfiguration();
        
        assertNotNull(config);
        assertEquals("https://test.openai.azure.com", config.get("endpoint"));
        assertEquals("test-deployment", config.get("deployment"));
        assertTrue((Boolean) config.get("apiKeyConfigured"));
    }

    @Test
    void testMonitoringMetricsInitialization() {
        // Test initial monitoring metrics
        Map<String, Object> metrics = aiService.getMonitoringMetrics();
        
        assertNotNull(metrics);
        assertEquals(0L, metrics.get("totalRequests"));
        assertEquals(0L, metrics.get("successfulRequests"));
        assertEquals(0L, metrics.get("failedRequests"));
        assertEquals(0L, metrics.get("retriedRequests"));
        assertEquals(0.0, metrics.get("successRate"));
        assertTrue((Boolean) metrics.get("configurationValid"));
    }

    @Test
    void testHealthStatusWhenHealthy() {
        // Test health status with no requests (should be healthy)
        Map<String, Object> healthStatus = aiService.getHealthStatus();
        
        assertNotNull(healthStatus);
        assertTrue((Boolean) healthStatus.get("healthy"));
        assertEquals(0.0, healthStatus.get("successRate"));
        assertEquals(0L, healthStatus.get("totalRequests"));
        assertTrue((Boolean) healthStatus.get("configurationValid"));
    }

    @Test
    void testExceptionFactoryMethods() {
        // Test AiServiceException static factory methods
        
        // Test connection error
        Exception cause = new RuntimeException("Connection failed");
        AiServiceException connectionError = AiServiceException.connectionError("Test connection error", cause);
        assertEquals("CONNECTION_ERROR", connectionError.getErrorCode());
        assertTrue(connectionError.isRetryable());
        assertNull(connectionError.getHttpStatusCode());
        
        // Test client error
        AiServiceException clientError = AiServiceException.clientError("Bad request", 400, "Invalid input");
        assertEquals("CLIENT_ERROR", clientError.getErrorCode());
        assertFalse(clientError.isRetryable());
        assertEquals(Integer.valueOf(400), clientError.getHttpStatusCode());
        
        // Test server error
        AiServiceException serverError = AiServiceException.serverError("Internal error", 500, "Server down");
        assertEquals("SERVER_ERROR", serverError.getErrorCode());
        assertTrue(serverError.isRetryable());
        assertEquals(Integer.valueOf(500), serverError.getHttpStatusCode());
        
        // Test timeout error
        AiServiceException timeoutError = AiServiceException.timeoutError("Request timeout", cause);
        assertEquals("TIMEOUT_ERROR", timeoutError.getErrorCode());
        assertTrue(timeoutError.isRetryable());
        
        // Test rate limit error (429 should be retryable)
        AiServiceException rateLimitError = AiServiceException.clientError("Rate limited", 429, "Too many requests");
        assertEquals("CLIENT_ERROR", rateLimitError.getErrorCode());
        assertTrue(rateLimitError.isRetryable());
        assertEquals(Integer.valueOf(429), rateLimitError.getHttpStatusCode());
    }

    @Test
    void testMetricsReset() {
        // Test metrics reset functionality
        aiService.resetMetrics();
        
        Map<String, Object> metrics = aiService.getMonitoringMetrics();
        assertEquals(0L, metrics.get("totalRequests"));
        assertEquals(0L, metrics.get("successfulRequests"));
        assertEquals(0L, metrics.get("failedRequests"));
        assertEquals(0L, metrics.get("retriedRequests"));
    }

    @Test
    void testConfigurationWithInvalidCredentials() {
        // Test service with invalid configuration
        AiService invalidService = new AiService(
            null, // null API key
            "",   // empty endpoint
            null, // null deployment
            settingRepository
        );
        
        // This should throw an exception during post-construct validation
        assertThrows(IllegalStateException.class, invalidService::validateConfiguration);
    }

    @Test
    void testResponseParsingErrorHandling() {
        // Test that AiServiceException.responseParsingError creates proper exception
        String testResponse = "{\"invalid\": \"json\"}";
        Exception cause = new RuntimeException("Parse failed");
        
        AiServiceException parseError = AiServiceException.responseParsingError(
            "Failed to parse response", cause, testResponse);
        
        assertEquals("RESPONSE_PARSING_ERROR", parseError.getErrorCode());
        assertFalse(parseError.isRetryable());
        assertNull(parseError.getHttpStatusCode());
        assertTrue(parseError.getMessage().contains("Failed to parse response"));
        assertTrue(parseError.getMessage().contains(testResponse));
    }

    @Test
    void testRetryableErrorDetection() {
        // Test various exception types for retryability determination
        
        // Network-related exceptions should be retryable
        ResourceAccessException networkError = new ResourceAccessException("Connection timeout");
        AiServiceException timeoutException = AiServiceException.timeoutError("Timeout", networkError);
        assertTrue(timeoutException.isRetryable());
        
        // Authentication errors should not be retryable
        AiServiceException authError = AiServiceException.authenticationError("Invalid API key");
        assertFalse(authError.isRetryable());
        
        // Configuration errors should not be retryable
        AiServiceException configError = AiServiceException.configurationError("Missing deployment");
        assertFalse(configError.isRetryable());
    }

    @Test
    void testSettingsRetrieval() {
        // Test settings retrieval with valid values
        when(settingRepository.findSetting("ai.max_tokens", null))
            .thenReturn(Optional.of(createMockSetting("ai.max_tokens", "1500")));
        when(settingRepository.findSetting("ai.temperature", null))
            .thenReturn(Optional.of(createMockSetting("ai.temperature", "0.8")));
        when(settingRepository.findSetting("ai.max_retries", null))
            .thenReturn(Optional.of(createMockSetting("ai.max_retries", "5")));
        
        Map<String, Object> config = aiService.getConfiguration();
        
        assertEquals(1500, config.get("maxTokens"));
        assertEquals(0.8, config.get("temperature"));
        assertEquals(5, config.get("maxRetries"));
    }

    @Test
    void testInvalidSettingsHandling() {
        // Test handling of invalid setting values
        when(settingRepository.findSetting("ai.max_tokens", null))
            .thenReturn(Optional.of(createMockSetting("ai.max_tokens", "invalid_number")));
        when(settingRepository.findSetting("ai.temperature", null))
            .thenReturn(Optional.of(createMockSetting("ai.temperature", "not_a_double")));
        
        Map<String, Object> config = aiService.getConfiguration();
        
        // Should fall back to defaults when settings are invalid
        assertEquals(1000, config.get("maxTokens"));  // Default value
        assertEquals(0.7, config.get("temperature")); // Default value
    }

    /**
     * Helper method to create mock settings
     */
    private com.tip.entity.NlsSetting createMockSetting(String name, String value) {
        com.tip.entity.NlsSetting setting = new com.tip.entity.NlsSetting();
        setting.setName(name);
        setting.setValue(value);
        return setting;
    }
}