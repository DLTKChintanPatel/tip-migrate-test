package com.tip.service;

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

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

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
    }
}