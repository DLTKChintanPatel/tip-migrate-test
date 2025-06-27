package com.tip.service;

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

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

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
    }
}