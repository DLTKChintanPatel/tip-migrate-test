package com.tip.service;

<<<<<<< HEAD
import com.tip.dto.nls.AiResponse;
import com.tip.exception.AiServiceException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;

import java.util.*;
=======
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tip.config.AzureOpenAiConfigurationProperties;
import com.tip.config.NlsConfigurationProperties;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.*;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.HttpServerErrorException;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestTemplate;

import java.math.BigDecimal;
>>>>>>> e2de7e1429808a5f6d1fe861b095a12a5721d5e9

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

<<<<<<< HEAD
@ExtendWith(MockitoExtension.class)
class AiServiceTest {
    
    @Mock
    private AiConfiguration aiConfiguration;
    
    @Mock
    private NlsSettingService settingService;
    
    @Mock
    private RestTemplate restTemplate;
    
    private AiService aiService;
    
    @BeforeEach
    void setUp() {
        // Configure mock AiConfiguration
        when(aiConfiguration.getKey()).thenReturn("test-api-key");
        when(aiConfiguration.getEndpoint()).thenReturn("https://test.openai.azure.com");
        when(aiConfiguration.getDeployment()).thenReturn("gpt-35-turbo");
        when(aiConfiguration.getApiVersion()).thenReturn("2023-05-15");
        when(aiConfiguration.getConnectionTimeoutMs()).thenReturn(30000);
        when(aiConfiguration.getReadTimeoutMs()).thenReturn(60000);
        when(aiConfiguration.getMaxRetryAttempts()).thenReturn(3);
        when(aiConfiguration.getRetryDelayMs()).thenReturn(1000L);
        when(aiConfiguration.getMaxRequestsPerMinute()).thenReturn(60);
        when(aiConfiguration.getMaxTokensPerRequest()).thenReturn(4000);
        when(aiConfiguration.getPromptTokenRate()).thenReturn(0.0015);
        when(aiConfiguration.getCompletionTokenRate()).thenReturn(0.002);
        when(aiConfiguration.getDefaultMaxTokens()).thenReturn(1000);
        when(aiConfiguration.getDefaultTemperature()).thenReturn(0.7);
        when(aiConfiguration.getDefaultTopP()).thenReturn(0.95);
        when(aiConfiguration.getDefaultFrequencyPenalty()).thenReturn(0.0);
        when(aiConfiguration.getDefaultPresencePenalty()).thenReturn(0.0);
        when(aiConfiguration.getChatCompletionsUrl()).thenReturn("https://test.openai.azure.com/openai/deployments/gpt-35-turbo/chat/completions?api-version=2023-05-15");
        
        // Configure mock NlsSettingService
        when(settingService.getIntSetting("ai.max_tokens", 1000)).thenReturn(1000);
        when(settingService.getDoubleSetting("ai.temperature", 0.7)).thenReturn(0.7);
        when(settingService.getDoubleSetting("ai.top_p", 0.95)).thenReturn(0.95);
        when(settingService.getDoubleSetting("ai.frequency_penalty", 0.0)).thenReturn(0.0);
        when(settingService.getDoubleSetting("ai.presence_penalty", 0.0)).thenReturn(0.0);
        
        aiService = new AiService(aiConfiguration, settingService);
    }
    
    @Test
    void testSuccessfulAiRequest() {
        // Given
        String userQuery = "Show me all high priority NCs";
        String systemPrompt = "You are an AI assistant for NC queries";
        
        Map<String, Object> mockResponse = createMockAzureOpenAIResponse(
            "{ \"ncPriority\": \"HIGH\" }", 150, 50, 200);
        
        when(restTemplate.exchange(anyString(), any(), any(), eq(Map.class)))
            .thenReturn(new ResponseEntity<>(mockResponse, HttpStatus.OK));
        
        // When
        AiResponse result = aiService.sendRequest(userQuery, systemPrompt);
        
        // Then
        assertNotNull(result);
        assertEquals("{ \"ncPriority\": \"HIGH\" }", result.getContent());
        assertEquals("gpt-35-turbo", result.getModelName());
        assertEquals(150, result.getPromptTokens());
        assertEquals(50, result.getCompletionTokens());
        assertEquals(200, result.getTotalTokens());
        assertTrue(result.getCost() > 0);
        assertNotNull(result.getRequestId());
        assertNotNull(result.getProcessingTimeMs());
    }
    
    @Test
    void testAiRequestWithRetry() {
        // Given
        String userQuery = "Test query";
        String systemPrompt = "Test prompt";
        
        // First call fails with server error
        when(restTemplate.exchange(anyString(), any(), any(), eq(Map.class)))
            .thenThrow(new HttpClientErrorException(HttpStatus.INTERNAL_SERVER_ERROR))
            .thenReturn(new ResponseEntity<>(createMockAzureOpenAIResponse("success", 100, 30, 130), HttpStatus.OK));
        
        // When
        AiResponse result = aiService.sendRequest(userQuery, systemPrompt);
        
        // Then
        assertNotNull(result);
        assertEquals("success", result.getContent());
        
        // Verify retry was attempted
        verify(restTemplate, times(2)).exchange(anyString(), any(), any(), eq(Map.class));
    }
    
    @Test
    void testAiRequestAuthenticationError() {
        // Given
        String userQuery = "Test query";
        String systemPrompt = "Test prompt";
        
        when(restTemplate.exchange(anyString(), any(), any(), eq(Map.class)))
            .thenThrow(new HttpClientErrorException(HttpStatus.UNAUTHORIZED));
        
        // When & Then
        AiServiceException exception = assertThrows(AiServiceException.class, 
            () -> aiService.sendRequest(userQuery, systemPrompt));
        
        assertEquals("AUTH_FAILED", exception.getErrorCode());
        assertEquals(401, exception.getHttpStatus());
        assertTrue(exception.isAuthError());
    }
    
    @Test
    void testAiRequestRateLimitError() {
        // Given
        String userQuery = "Test query";
        String systemPrompt = "Test prompt";
        
        when(restTemplate.exchange(anyString(), any(), any(), eq(Map.class)))
            .thenThrow(new HttpClientErrorException(HttpStatus.TOO_MANY_REQUESTS));
        
        // When & Then
        AiServiceException exception = assertThrows(AiServiceException.class, 
            () -> aiService.sendRequest(userQuery, systemPrompt));
        
        assertEquals("RATE_LIMITED", exception.getErrorCode());
        assertEquals(429, exception.getHttpStatus());
        assertTrue(exception.isRateLimited());
        assertTrue(exception.isRetryable());
    }
    
    @Test
    void testCostCalculation() {
        // Given
        AiResponse response = new AiResponse();
        response.setPromptTokens(1000);
        response.setCompletionTokens(500);
        
        // When
        Double cost = response.calculateCost(0.0015, 0.002);
        
        // Then
        assertEquals(0.0025, cost, 0.0001); // 1000*0.0015/1000 + 500*0.002/1000
    }
    
    @Test
    void testHealthInfo() {
        // When
        Map<String, Object> health = aiService.getHealthInfo();
        
        // Then
        assertNotNull(health);
        assertEquals("AiService", health.get("service"));
        assertEquals("UP", health.get("status"));
        assertEquals("https://test.openai.azure.com", health.get("endpoint"));
        assertEquals("gpt-35-turbo", health.get("deployment"));
        assertEquals("2023-05-15", health.get("apiVersion"));
        assertNotNull(health.get("timestamp"));
    }
    
    @Test
    void testInvalidResponseStructure() {
        // Given
        String userQuery = "Test query";
        String systemPrompt = "Test prompt";
        
        Map<String, Object> invalidResponse = new HashMap<>();
        invalidResponse.put("error", "Invalid response structure");
        
        when(restTemplate.exchange(anyString(), any(), any(), eq(Map.class)))
            .thenReturn(new ResponseEntity<>(invalidResponse, HttpStatus.OK));
        
        // When & Then
        AiServiceException exception = assertThrows(AiServiceException.class, 
            () -> aiService.sendRequest(userQuery, systemPrompt));
        
        assertTrue(exception.getMessage().contains("No choices in AI response"));
    }
    
    @Test
    void testEmptyContentResponse() {
        // Given
        String userQuery = "Test query";
        String systemPrompt = "Test prompt";
        
        Map<String, Object> emptyContentResponse = createMockAzureOpenAIResponse("", 100, 30, 130);
        
        when(restTemplate.exchange(anyString(), any(), any(), eq(Map.class)))
            .thenReturn(new ResponseEntity<>(emptyContentResponse, HttpStatus.OK));
        
        // When & Then
        AiServiceException exception = assertThrows(AiServiceException.class, 
            () -> aiService.sendRequest(userQuery, systemPrompt));
        
        assertTrue(exception.getMessage().contains("Empty content in AI response"));
    }
    
    /**
     * Helper method to create mock Azure OpenAI response
     */
    private Map<String, Object> createMockAzureOpenAIResponse(String content, int promptTokens, 
                                                             int completionTokens, int totalTokens) {
        Map<String, Object> message = Map.of("role", "assistant", "content", content);
        Map<String, Object> choice = Map.of("message", message, "index", 0, "finish_reason", "stop");
        Map<String, Object> usage = Map.of(
            "prompt_tokens", promptTokens,
            "completion_tokens", completionTokens,
            "total_tokens", totalTokens
        );
        
        return Map.of(
            "choices", List.of(choice),
            "usage", usage,
            "id", "test-response-id",
            "object", "chat.completion",
            "created", System.currentTimeMillis() / 1000
        );
=======
/**
 * Comprehensive unit tests for AiService
 * Tests Azure OpenAI integration, error handling, and cost calculation
 */
@ExtendWith(MockitoExtension.class)
class AiServiceTest {

    @Mock
    private AzureOpenAiConfigurationProperties azureConfig;

    @Mock
    private NlsConfigurationProperties nlsConfig;

    @Mock
    private RestTemplate restTemplate;

    @Mock
    private ObjectMapper objectMapper;

    @InjectMocks
    private AiService aiService;

    private String testSystemPrompt;
    private String testUserQuery;
    private String mockApiResponse;

    @BeforeEach
    void setUp() {
        testSystemPrompt = "You are a helpful AI assistant for NC queries.";
        testUserQuery = "Show me high priority NCs";
        mockApiResponse = """
            {
              "choices": [
                {
                  "message": {
                    "content": "{\\"ncPriority\\": \\"HIGH\\"}"
                  }
                }
              ],
              "usage": {
                "prompt_tokens": 50,
                "completion_tokens": 25,
                "total_tokens": 75
              },
              "model": "gpt-35-turbo"
            }
            """;

        // Setup configuration mocks
        setupConfigurationMocks();
    }

    @Test
    void generateResponse_WithValidRequest_ReturnsSuccessfulResponse() throws Exception {
        // Arrange
        ResponseEntity<String> mockResponse = new ResponseEntity<>(mockApiResponse, HttpStatus.OK);
        when(restTemplate.exchange(anyString(), eq(HttpMethod.POST), any(HttpEntity.class), eq(String.class)))
            .thenReturn(mockResponse);

        // Act
        AiService.AiResponse response = aiService.generateResponse(testSystemPrompt, testUserQuery);

        // Assert
        assertTrue(response.isSuccess());
        assertEquals("{\"ncPriority\": \"HIGH\"}", response.getContent());
        assertEquals("gpt-35-turbo", response.getModel());
        assertEquals(Integer.valueOf(50), response.getPromptTokens());
        assertEquals(Integer.valueOf(25), response.getCompletionTokens());
        assertEquals(Integer.valueOf(75), response.getTotalTokens());
        assertNotNull(response.getCost());
        assertTrue(response.getCost().compareTo(BigDecimal.ZERO) > 0);

        // Verify API call
        verify(restTemplate).exchange(anyString(), eq(HttpMethod.POST), any(HttpEntity.class), eq(String.class));
        verify(azureConfig).validate();
    }

    @Test
    void generateResponse_WithInvalidApiKey_ReturnsUnauthorizedError() {
        // Arrange
        HttpClientErrorException unauthorizedException = new HttpClientErrorException(HttpStatus.UNAUTHORIZED);
        when(restTemplate.exchange(anyString(), eq(HttpMethod.POST), any(HttpEntity.class), eq(String.class)))
            .thenThrow(unauthorizedException);

        // Act
        AiService.AiResponse response = aiService.generateResponse(testSystemPrompt, testUserQuery);

        // Assert
        assertFalse(response.isSuccess());
        assertEquals("Invalid Azure OpenAI API key", response.getError());
        assertNull(response.getContent());
    }

    @Test
    void generateResponse_WithRateLimitExceeded_ReturnsRateLimitError() {
        // Arrange
        HttpClientErrorException rateLimitException = new HttpClientErrorException(HttpStatus.TOO_MANY_REQUESTS);
        when(restTemplate.exchange(anyString(), eq(HttpMethod.POST), any(HttpEntity.class), eq(String.class)))
            .thenThrow(rateLimitException);

        // Act
        AiService.AiResponse response = aiService.generateResponse(testSystemPrompt, testUserQuery);

        // Assert
        assertFalse(response.isSuccess());
        assertEquals("Rate limit exceeded. Please try again later.", response.getError());
    }

    @Test
    void generateResponse_WithBadRequest_ReturnsBadRequestError() throws Exception {
        // Arrange
        String errorResponse = """
            {
              "error": {
                "message": "Invalid request parameters"
              }
            }
            """;
        HttpClientErrorException badRequestException = new HttpClientErrorException(
            HttpStatus.BAD_REQUEST, "Bad Request", errorResponse.getBytes(), null);
        
        when(restTemplate.exchange(anyString(), eq(HttpMethod.POST), any(HttpEntity.class), eq(String.class)))
            .thenThrow(badRequestException);
        when(objectMapper.readTree(anyString())).thenReturn(
            new ObjectMapper().readTree(errorResponse));

        // Act
        AiService.AiResponse response = aiService.generateResponse(testSystemPrompt, testUserQuery);

        // Assert
        assertFalse(response.isSuccess());
        assertTrue(response.getError().contains("Invalid request parameters"));
    }

    @Test
    void generateResponse_WithServerError_ReturnsServerError() {
        // Arrange
        HttpServerErrorException serverException = new HttpServerErrorException(HttpStatus.INTERNAL_SERVER_ERROR);
        when(restTemplate.exchange(anyString(), eq(HttpMethod.POST), any(HttpEntity.class), eq(String.class)))
            .thenThrow(serverException);

        // Act
        AiService.AiResponse response = aiService.generateResponse(testSystemPrompt, testUserQuery);

        // Assert
        assertFalse(response.isSuccess());
        assertEquals("Azure OpenAI service temporarily unavailable", response.getError());
    }

    @Test
    void generateResponse_WithNetworkError_ReturnsNetworkError() {
        // Arrange
        ResourceAccessException networkException = new ResourceAccessException("Connection timeout");
        when(restTemplate.exchange(anyString(), eq(HttpMethod.POST), any(HttpEntity.class), eq(String.class)))
            .thenThrow(networkException);

        // Act
        AiService.AiResponse response = aiService.generateResponse(testSystemPrompt, testUserQuery);

        // Assert
        assertFalse(response.isSuccess());
        assertEquals("Network error connecting to Azure OpenAI service", response.getError());
    }

    @Test
    void generateResponse_WithMalformedApiResponse_ReturnsParsingError() throws Exception {
        // Arrange
        String malformedResponse = "{ invalid json }";
        ResponseEntity<String> mockResponse = new ResponseEntity<>(malformedResponse, HttpStatus.OK);
        when(restTemplate.exchange(anyString(), eq(HttpMethod.POST), any(HttpEntity.class), eq(String.class)))
            .thenReturn(mockResponse);
        when(objectMapper.readTree(anyString())).thenThrow(new RuntimeException("JSON parsing error"));

        // Act
        AiService.AiResponse response = aiService.generateResponse(testSystemPrompt, testUserQuery);

        // Assert
        assertFalse(response.isSuccess());
        assertTrue(response.getError().contains("Error parsing AI response"));
    }

    @Test
    void generateResponse_WithEmptyChoices_ReturnsNoChoicesError() throws Exception {
        // Arrange
        String responseWithNoChoices = """
            {
              "choices": [],
              "usage": {
                "prompt_tokens": 50,
                "completion_tokens": 0,
                "total_tokens": 50
              }
            }
            """;
        ResponseEntity<String> mockResponse = new ResponseEntity<>(responseWithNoChoices, HttpStatus.OK);
        when(restTemplate.exchange(anyString(), eq(HttpMethod.POST), any(HttpEntity.class), eq(String.class)))
            .thenReturn(mockResponse);

        // Act
        AiService.AiResponse response = aiService.generateResponse(testSystemPrompt, testUserQuery);

        // Assert
        assertFalse(response.isSuccess());
        assertEquals("No choices in API response", response.getError());
    }

    @Test
    void generateResponse_WithConfigurationError_ReturnsConfigError() {
        // Arrange
        doThrow(new IllegalStateException("Azure OpenAI API key is not configured"))
            .when(azureConfig).validate();

        // Act
        AiService.AiResponse response = aiService.generateResponse(testSystemPrompt, testUserQuery);

        // Assert
        assertFalse(response.isSuccess());
        assertTrue(response.getError().contains("Azure OpenAI API key is not configured"));
    }

    @Test
    void testConnection_WithSuccessfulResponse_ReturnsTrue() throws Exception {
        // Arrange
        String connectionTestResponse = """
            {
              "choices": [
                {
                  "message": {
                    "content": "OK"
                  }
                }
              ],
              "usage": {
                "prompt_tokens": 10,
                "completion_tokens": 5,
                "total_tokens": 15
              }
            }
            """;
        ResponseEntity<String> mockResponse = new ResponseEntity<>(connectionTestResponse, HttpStatus.OK);
        when(restTemplate.exchange(anyString(), eq(HttpMethod.POST), any(HttpEntity.class), eq(String.class)))
            .thenReturn(mockResponse);

        // Act
        boolean result = aiService.testConnection();

        // Assert
        assertTrue(result);
    }

    @Test
    void testConnection_WithFailure_ReturnsFalse() {
        // Arrange
        when(restTemplate.exchange(anyString(), eq(HttpMethod.POST), any(HttpEntity.class), eq(String.class)))
            .thenThrow(new RuntimeException("Connection failed"));

        // Act
        boolean result = aiService.testConnection();

        // Assert
        assertFalse(result);
    }

    @Test
    void calculateCost_ForGpt35Turbo_ReturnsCorrectCost() throws Exception {
        // This test requires access to the private calculateCost method
        // We test it indirectly through generateResponse
        
        // Arrange
        ResponseEntity<String> mockResponse = new ResponseEntity<>(mockApiResponse, HttpStatus.OK);
        when(restTemplate.exchange(anyString(), eq(HttpMethod.POST), any(HttpEntity.class), eq(String.class)))
            .thenReturn(mockResponse);
        when(azureConfig.getDeployment()).thenReturn("gpt-35-turbo");

        // Act
        AiService.AiResponse response = aiService.generateResponse(testSystemPrompt, testUserQuery);

        // Assert
        assertTrue(response.isSuccess());
        BigDecimal expectedCost = BigDecimal.valueOf(0.0015 * 50 / 1000 + 0.002 * 25 / 1000);
        assertEquals(0, response.getCost().compareTo(expectedCost.setScale(6, BigDecimal.ROUND_HALF_UP)));
    }

    @Test
    void calculateCost_ForGpt4_ReturnsCorrectCost() throws Exception {
        // Arrange
        ResponseEntity<String> mockResponse = new ResponseEntity<>(mockApiResponse, HttpStatus.OK);
        when(restTemplate.exchange(anyString(), eq(HttpMethod.POST), any(HttpEntity.class), eq(String.class)))
            .thenReturn(mockResponse);
        when(azureConfig.getDeployment()).thenReturn("gpt-4");

        // Act
        AiService.AiResponse response = aiService.generateResponse(testSystemPrompt, testUserQuery);

        // Assert
        assertTrue(response.isSuccess());
        // GPT-4 has higher costs: $0.03 input, $0.06 output per 1K tokens
        BigDecimal expectedCost = BigDecimal.valueOf(0.03 * 50 / 1000 + 0.06 * 25 / 1000);
        assertEquals(0, response.getCost().compareTo(expectedCost.setScale(6, BigDecimal.ROUND_HALF_UP)));
    }

    // Helper methods

    private void setupConfigurationMocks() {
        when(azureConfig.getKey()).thenReturn("test-api-key");
        when(azureConfig.getEndpoint()).thenReturn("https://test.openai.azure.com/");
        when(azureConfig.getDeployment()).thenReturn("gpt-35-turbo");
        when(azureConfig.getApiVersion()).thenReturn("2023-05-15");
        when(azureConfig.getChatCompletionsUrl()).thenReturn(
            "https://test.openai.azure.com/openai/deployments/gpt-35-turbo/chat/completions?api-version=2023-05-15");

        NlsConfigurationProperties.Ai aiConfig = new NlsConfigurationProperties.Ai();
        aiConfig.setMaxTokens(1000);
        aiConfig.setTemperature(0.7);
        when(nlsConfig.getAi()).thenReturn(aiConfig);

        doNothing().when(azureConfig).validate();
>>>>>>> e2de7e1429808a5f6d1fe861b095a12a5721d5e9
    }
}