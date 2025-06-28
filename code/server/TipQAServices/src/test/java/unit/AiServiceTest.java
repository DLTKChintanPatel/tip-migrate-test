package com.tip.service;

import com.tip.dto.nls.AiResponse;
import com.tip.repository.NlsSettingRepository;
import com.tip.entity.NlsSetting;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.*;
import org.springframework.test.util.ReflectionTestUtils;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.HttpServerErrorException;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestTemplate;

import java.util.*;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AiServiceTest {

    @Mock
    private RestTemplate restTemplate;

    @Mock
    private NlsSettingRepository settingRepository;

    @InjectMocks
    private AiService aiService;

    private String testApiKey = "test-api-key";
    private String testEndpoint = "https://test.openai.azure.com";
    private String testDeployment = "test-deployment";

    @BeforeEach
    void setUp() {
        // Set test configuration values using reflection
        ReflectionTestUtils.setField(aiService, "apiKey", testApiKey);
        ReflectionTestUtils.setField(aiService, "endpoint", testEndpoint);
        ReflectionTestUtils.setField(aiService, "deploymentName", testDeployment);
        ReflectionTestUtils.setField(aiService, "restTemplate", restTemplate);
    }

    @Test
    void testSendRequest_SuccessfulResponse() {
        // Given
        String userQuery = "Show me high priority NCs";
        String systemPrompt = "You are an AI assistant for TIP system";
        
        Map<String, Object> mockResponse = createMockAzureOpenAIResponse();
        ResponseEntity<Map> responseEntity = new ResponseEntity<>(mockResponse, HttpStatus.OK);
        
        when(settingRepository.findSetting("ai.max_tokens", null))
                .thenReturn(Optional.of(createSetting("ai.max_tokens", "1000")));
        when(settingRepository.findSetting("ai.temperature", null))
                .thenReturn(Optional.of(createSetting("ai.temperature", "0.7")));
        
        when(restTemplate.exchange(anyString(), eq(HttpMethod.POST), any(HttpEntity.class), eq(Map.class)))
                .thenReturn(responseEntity);

        // When
        AiResponse result = aiService.sendRequest(userQuery, systemPrompt);

        // Then
        assertNotNull(result);
        assertEquals("{\n  \"ncPriority\": \"HIGH\",\n  \"nc_date_creat\": {\n    \"operator\": \">=\",\n    \"value\": \"LAST_WEEK\"\n  }\n}", result.getContent());
        assertEquals(testDeployment, result.getModelName());
        assertEquals(Integer.valueOf(150), result.getPromptTokens());
        assertEquals(Integer.valueOf(75), result.getCompletionTokens());
        assertNotNull(result.getCost());

        // Verify request structure
        ArgumentCaptor<HttpEntity> entityCaptor = ArgumentCaptor.forClass(HttpEntity.class);
        verify(restTemplate).exchange(anyString(), eq(HttpMethod.POST), entityCaptor.capture(), eq(Map.class));
        
        HttpEntity<?> capturedEntity = entityCaptor.getValue();
        HttpHeaders headers = capturedEntity.getHeaders();
        assertEquals(MediaType.APPLICATION_JSON, headers.getContentType());
        assertEquals(testApiKey, headers.getFirst("api-key"));

        @SuppressWarnings("unchecked")
        Map<String, Object> requestBody = (Map<String, Object>) capturedEntity.getBody();
        assertNotNull(requestBody);
        assertEquals(1000, requestBody.get("max_tokens"));
        assertEquals(0.7, requestBody.get("temperature"));
        
        @SuppressWarnings("unchecked")
        List<Map<String, Object>> messages = (List<Map<String, Object>>) requestBody.get("messages");
        assertEquals(2, messages.size());
        assertEquals("system", messages.get(0).get("role"));
        assertEquals(systemPrompt, messages.get(0).get("content"));
        assertEquals("user", messages.get(1).get("role"));
        assertEquals(userQuery, messages.get(1).get("content"));
    }

    @Test
    void testSendRequest_DefaultSettings() {
        // Given
        String userQuery = "Test query";
        String systemPrompt = "Test prompt";
        
        Map<String, Object> mockResponse = createMockAzureOpenAIResponse();
        ResponseEntity<Map> responseEntity = new ResponseEntity<>(mockResponse, HttpStatus.OK);
        
        when(settingRepository.findSetting("ai.max_tokens", null))
                .thenReturn(Optional.empty());
        when(settingRepository.findSetting("ai.temperature", null))
                .thenReturn(Optional.empty());
        
        when(restTemplate.exchange(anyString(), eq(HttpMethod.POST), any(HttpEntity.class), eq(Map.class)))
                .thenReturn(responseEntity);

        // When
        AiResponse result = aiService.sendRequest(userQuery, systemPrompt);

        // Then
        assertNotNull(result);
        
        // Verify default values were used
        ArgumentCaptor<HttpEntity> entityCaptor = ArgumentCaptor.forClass(HttpEntity.class);
        verify(restTemplate).exchange(anyString(), eq(HttpMethod.POST), entityCaptor.capture(), eq(Map.class));
        
        @SuppressWarnings("unchecked")
        Map<String, Object> requestBody = (Map<String, Object>) entityCaptor.getValue().getBody();
        assertEquals(1000, requestBody.get("max_tokens")); // default value
        assertEquals(0.7, requestBody.get("temperature")); // default value
    }

    @Test
    void testSendRequest_HttpClientError() {
        // Given
        String userQuery = "Test query";
        String systemPrompt = "Test prompt";
        
        when(settingRepository.findSetting(anyString(), isNull()))
                .thenReturn(Optional.empty());
        
        HttpClientErrorException exception = new HttpClientErrorException(
                HttpStatus.BAD_REQUEST, "Bad Request", "{\"error\": \"Invalid request\"}".getBytes(), null);
        
        when(restTemplate.exchange(anyString(), eq(HttpMethod.POST), any(HttpEntity.class), eq(Map.class)))
                .thenThrow(exception);

        // When & Then
        AiServiceException thrown = assertThrows(AiServiceException.class, () -> {
            aiService.sendRequest(userQuery, systemPrompt);
        });
        
        assertTrue(thrown.getMessage().contains("AI service client error"));
        assertEquals(exception, thrown.getCause());
    }

    @Test
    void testSendRequest_HttpServerError() {
        // Given
        String userQuery = "Test query";
        String systemPrompt = "Test prompt";
        
        when(settingRepository.findSetting(anyString(), isNull()))
                .thenReturn(Optional.empty());
        
        HttpServerErrorException exception = new HttpServerErrorException(
                HttpStatus.INTERNAL_SERVER_ERROR, "Server Error", "{\"error\": \"Internal server error\"}".getBytes(), null);
        
        when(restTemplate.exchange(anyString(), eq(HttpMethod.POST), any(HttpEntity.class), eq(Map.class)))
                .thenThrow(exception);

        // When & Then
        AiServiceException thrown = assertThrows(AiServiceException.class, () -> {
            aiService.sendRequest(userQuery, systemPrompt);
        });
        
        assertTrue(thrown.getMessage().contains("AI service server error"));
        assertEquals(exception, thrown.getCause());
    }

    @Test
    void testSendRequest_ConnectionTimeout() {
        // Given
        String userQuery = "Test query";
        String systemPrompt = "Test prompt";
        
        when(settingRepository.findSetting(anyString(), isNull()))
                .thenReturn(Optional.empty());
        
        ResourceAccessException exception = new ResourceAccessException("Connection timeout");
        
        when(restTemplate.exchange(anyString(), eq(HttpMethod.POST), any(HttpEntity.class), eq(Map.class)))
                .thenThrow(exception);

        // When & Then
        AiServiceException thrown = assertThrows(AiServiceException.class, () -> {
            aiService.sendRequest(userQuery, systemPrompt);
        });
        
        assertTrue(thrown.getMessage().contains("AI service connection error"));
        assertEquals(exception, thrown.getCause());
    }

    @Test
    void testSendRequest_UnexpectedError() {
        // Given
        String userQuery = "Test query";
        String systemPrompt = "Test prompt";
        
        when(settingRepository.findSetting(anyString(), isNull()))
                .thenReturn(Optional.empty());
        
        RuntimeException exception = new RuntimeException("Unexpected error");
        
        when(restTemplate.exchange(anyString(), eq(HttpMethod.POST), any(HttpEntity.class), eq(Map.class)))
                .thenThrow(exception);

        // When & Then
        AiServiceException thrown = assertThrows(AiServiceException.class, () -> {
            aiService.sendRequest(userQuery, systemPrompt);
        });
        
        assertTrue(thrown.getMessage().contains("AI service error"));
        assertEquals(exception, thrown.getCause());
    }

    @Test
    void testParseAiResponse_InvalidResponse() {
        // Given
        String userQuery = "Test query";
        String systemPrompt = "Test prompt";
        
        Map<String, Object> invalidResponse = Map.of("invalid", "structure");
        ResponseEntity<Map> responseEntity = new ResponseEntity<>(invalidResponse, HttpStatus.OK);
        
        when(settingRepository.findSetting(anyString(), isNull()))
                .thenReturn(Optional.empty());
        
        when(restTemplate.exchange(anyString(), eq(HttpMethod.POST), any(HttpEntity.class), eq(Map.class)))
                .thenReturn(responseEntity);

        // When & Then
        AiServiceException thrown = assertThrows(AiServiceException.class, () -> {
            aiService.sendRequest(userQuery, systemPrompt);
        });
        
        assertTrue(thrown.getMessage().contains("Failed to parse AI response"));
    }

    @Test
    void testUrlConstruction() {
        // Given
        String userQuery = "Test query";
        String systemPrompt = "Test prompt";
        
        Map<String, Object> mockResponse = createMockAzureOpenAIResponse();
        ResponseEntity<Map> responseEntity = new ResponseEntity<>(mockResponse, HttpStatus.OK);
        
        when(settingRepository.findSetting(anyString(), isNull()))
                .thenReturn(Optional.empty());
        
        when(restTemplate.exchange(anyString(), eq(HttpMethod.POST), any(HttpEntity.class), eq(Map.class)))
                .thenReturn(responseEntity);

        // When
        aiService.sendRequest(userQuery, systemPrompt);

        // Then
        ArgumentCaptor<String> urlCaptor = ArgumentCaptor.forClass(String.class);
        verify(restTemplate).exchange(urlCaptor.capture(), eq(HttpMethod.POST), any(HttpEntity.class), eq(Map.class));
        
        String capturedUrl = urlCaptor.getValue();
        String expectedUrl = String.format("%s/openai/deployments/%s/chat/completions?api-version=2023-05-15", 
                testEndpoint, testDeployment);
        assertEquals(expectedUrl, capturedUrl);
    }

    @Test
    void testCostCalculation() {
        // Given
        AiResponse response = new AiResponse();
        response.setPromptTokens(1000);
        response.setCompletionTokens(500);

        // When
        Double cost = response.calculateCost();

        // Then
        assertNotNull(cost);
        // Expected: (1000 * 0.0015/1000) + (500 * 0.002/1000) = 0.0015 + 0.001 = 0.0025
        assertEquals(0.0025, cost, 0.0001);
    }

    @Test
    void testCostCalculation_NullTokens() {
        // Given
        AiResponse response = new AiResponse();
        response.setPromptTokens(null);
        response.setCompletionTokens(null);

        // When
        Double cost = response.calculateCost();

        // Then
        assertEquals(0.0, cost, 0.0001);
    }

    @Test
    void testSettings_IntegerParsing() {
        // Given
        when(settingRepository.findSetting("ai.max_tokens", null))
                .thenReturn(Optional.of(createSetting("ai.max_tokens", "1500")));
        
        String userQuery = "Test query";
        String systemPrompt = "Test prompt";
        
        Map<String, Object> mockResponse = createMockAzureOpenAIResponse();
        ResponseEntity<Map> responseEntity = new ResponseEntity<>(mockResponse, HttpStatus.OK);
        
        when(restTemplate.exchange(anyString(), eq(HttpMethod.POST), any(HttpEntity.class), eq(Map.class)))
                .thenReturn(responseEntity);

        // When
        aiService.sendRequest(userQuery, systemPrompt);

        // Then
        ArgumentCaptor<HttpEntity> entityCaptor = ArgumentCaptor.forClass(HttpEntity.class);
        verify(restTemplate).exchange(anyString(), eq(HttpMethod.POST), entityCaptor.capture(), eq(Map.class));
        
        @SuppressWarnings("unchecked")
        Map<String, Object> requestBody = (Map<String, Object>) entityCaptor.getValue().getBody();
        assertEquals(1500, requestBody.get("max_tokens"));
    }

    @Test
    void testSettings_DoubleParsing() {
        // Given
        when(settingRepository.findSetting("ai.temperature", null))
                .thenReturn(Optional.of(createSetting("ai.temperature", "0.9")));
        
        String userQuery = "Test query";
        String systemPrompt = "Test prompt";
        
        Map<String, Object> mockResponse = createMockAzureOpenAIResponse();
        ResponseEntity<Map> responseEntity = new ResponseEntity<>(mockResponse, HttpStatus.OK);
        
        when(restTemplate.exchange(anyString(), eq(HttpMethod.POST), any(HttpEntity.class), eq(Map.class)))
                .thenReturn(responseEntity);

        // When
        aiService.sendRequest(userQuery, systemPrompt);

        // Then
        ArgumentCaptor<HttpEntity> entityCaptor = ArgumentCaptor.forClass(HttpEntity.class);
        verify(restTemplate).exchange(anyString(), eq(HttpMethod.POST), entityCaptor.capture(), eq(Map.class));
        
        @SuppressWarnings("unchecked")
        Map<String, Object> requestBody = (Map<String, Object>) entityCaptor.getValue().getBody();
        assertEquals(0.9, requestBody.get("temperature"));
    }

    // Helper methods
    private Map<String, Object> createMockAzureOpenAIResponse() {
        Map<String, Object> message = Map.of(
                "role", "assistant",
                "content", "{\n  \"ncPriority\": \"HIGH\",\n  \"nc_date_creat\": {\n    \"operator\": \">=\",\n    \"value\": \"LAST_WEEK\"\n  }\n}"
        );
        
        Map<String, Object> choice = Map.of(
                "index", 0,
                "message", message,
                "finish_reason", "stop"
        );
        
        Map<String, Object> usage = Map.of(
                "prompt_tokens", 150,
                "completion_tokens", 75,
                "total_tokens", 225
        );
        
        return Map.of(
                "id", "chatcmpl-test123",
                "object", "chat.completion",
                "created", 1640995200,
                "model", testDeployment,
                "choices", Arrays.asList(choice),
                "usage", usage
        );
    }

    private NlsSetting createSetting(String name, String value) {
        NlsSetting setting = new NlsSetting();
        setting.setName(name);
        setting.setValue(value);
        return setting;
    }

    // Exception classes for testing
    public static class AiServiceException extends RuntimeException {
        public AiServiceException(String message, Throwable cause) {
            super(message, cause);
        }
    }
}