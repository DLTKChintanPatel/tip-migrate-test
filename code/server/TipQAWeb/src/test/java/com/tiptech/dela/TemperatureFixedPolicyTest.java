package com.tiptech.dela;

import com.tiptech.dela.config.DelaConfiguration;
import com.tiptech.dela.model.ai.AICompletionRequest;
import com.tiptech.dela.model.dgpt.DGPTCompletionRequest;
import com.tiptech.dela.provider.impl.AnthropicProvider;
import com.tiptech.dela.provider.impl.AzureOpenAIProvider;
import com.tiptech.dela.provider.impl.BedrockProvider;
import com.tiptech.dela.provider.impl.OpenAIProvider;
import com.tiptech.dela.service.DGPTService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.mockito.junit.jupiter.MockitoSettings;
import org.mockito.quality.Strictness;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.core.ValueOperations;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.client.RestTemplate;

import java.util.*;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

/**
 * Unit tests to verify FIXED TEMPERATURE POLICY across all DELA providers.
 *
 * REQUIREMENT: Temperature MUST be fixed at 0.0 for all completion API calls.
 *
 * Rationale:
 * - Maximum accuracy for document parsing/QA
 * - Consistency across all providers (OpenAI, Azure OpenAI, Anthropic, Bedrock, DGPT)
 * - Reduced hallucinations
 * - Predictable, deterministic responses
 *
 * This test suite ensures that:
 * 1. AICompletionRequest defaults to temperature=0.0
 * 2. All provider implementations use temperature=0.0
 * 3. DGPT service uses temperature=0.0
 * 4. Configuration values reflect the fixed policy
 *
 * @author TIP Development Team
 * @version 1.0.0
 * @since 2024-12-24
 */
@ExtendWith(MockitoExtension.class)
@MockitoSettings(strictness = Strictness.LENIENT)
@DisplayName("DELA Fixed Temperature Policy Tests")
public class TemperatureFixedPolicyTest {

    private static final Double EXPECTED_TEMPERATURE = 0.0;
    private static final String TEST_USER_EMAIL = "test@deltek.com";
    private static final String TEST_JWT = "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.test.token";

    @Mock
    private DelaConfiguration config;

    @Mock
    private RestTemplate restTemplate;

    @Mock
    private RedisTemplate<String, String> redisTemplate;

    @Mock
    private ValueOperations<String, String> valueOperations;

    @BeforeEach
    void setUp() {
        // Mock common configuration
        when(config.getOpenaiEndpoint()).thenReturn("https://api.openai.com/v1");
        when(config.getOpenaiApiKey()).thenReturn("test-key");
        when(config.getOpenaiModelCompletion()).thenReturn("gpt-4");

        when(config.getAzureEndpoint()).thenReturn("https://test.openai.azure.com");
        when(config.getAzureApiKey()).thenReturn("test-key");
        when(config.getAzureDeploymentCompletion()).thenReturn("gpt-4-deployment");

        when(config.getAnthropicApiKey()).thenReturn("test-key");
        when(config.getAnthropicApiVersion()).thenReturn("2023-06-01");
        when(config.getAnthropicModelCompletion()).thenReturn("claude-3-5-haiku-20241022");

        when(config.getBedrockBearerToken()).thenReturn("test-token");
        when(config.getBedrockRegion()).thenReturn("us-east-1");
        when(config.getBedrockModelCompletion()).thenReturn("anthropic.claude-3-5-sonnet-20240620-v1:0");

        when(config.getDgptCompletionEndpoint()).thenReturn("https://dda.tst.engdeltek.com/dgpt/v1/completion");
        when(config.getDgptRequestTimeoutSeconds()).thenReturn(120);
        when(config.getDgptPreferredCompletionModel()).thenReturn("gpt4o-mini");
        when(config.getDgptAuthEndpoint()).thenReturn("https://dda.tst.engdeltek.com/auth/v1/user_token/tip");
        when(config.getDgptSystemBearerToken()).thenReturn("test-bearer");
        when(config.getDgptJwtCacheDurationMinutes()).thenReturn(55);

        when(redisTemplate.opsForValue()).thenReturn(valueOperations);
        when(valueOperations.get(anyString())).thenReturn(TEST_JWT);
    }

    // ============================================
    // Test 1: AICompletionRequest Default Temperature
    // ============================================

    @Test
    @DisplayName("AICompletionRequest should default temperature to 0.0")
    void testAICompletionRequest_DefaultTemperature() {
        // Act
        AICompletionRequest request = new AICompletionRequest();

        // Assert
        assertNotNull(request.getTemperature(),
            "Temperature should be initialized in constructor");
        assertEquals(EXPECTED_TEMPERATURE, request.getTemperature(),
            "AICompletionRequest must default temperature to 0.0");
    }

    @Test
    @DisplayName("AICompletionRequest should allow temperature to be set (but should not be used)")
    void testAICompletionRequest_SetTemperature() {
        // Arrange
        AICompletionRequest request = new AICompletionRequest();

        // Act
        request.setTemperature(1.0);

        // Assert
        assertEquals(1.0, request.getTemperature(),
            "Setter should work but should not be called in production code");

        // WARNING: This test verifies the setter works, but in practice,
        // setTemperature() should NEVER be called in the codebase.
    }

    // ============================================
    // Test 2: DelaConfiguration Fixed Values
    // ============================================

    @Test
    @DisplayName("DelaConfiguration temperature values should reflect fixed policy")
    void testDelaConfiguration_TemperatureValues() {
        // Arrange
        DelaConfiguration realConfig = new DelaConfiguration();

        // Assert - All temperature values should be 0.0
        assertEquals(EXPECTED_TEMPERATURE, realConfig.getOpenaiTemperature(),
            "OpenAI temperature should be fixed at 0.0");
        assertEquals(EXPECTED_TEMPERATURE, realConfig.getAzureTemperature(),
            "Azure OpenAI temperature should be fixed at 0.0");
        assertEquals(EXPECTED_TEMPERATURE, realConfig.getBedrockTemperature(),
            "Bedrock temperature should be fixed at 0.0");
        assertEquals(EXPECTED_TEMPERATURE, realConfig.getAnthropicTemperature(),
            "Anthropic temperature should be fixed at 0.0");
    }

    // ============================================
    // Test 3: OpenAI Provider Temperature
    // ============================================

    @Test
    @DisplayName("OpenAI Provider should send temperature=0.0 in request payload")
    void testOpenAIProvider_UsesFixedTemperature() throws Exception {
        // Arrange
        OpenAIProvider provider = new OpenAIProvider();
        provider.setConfig(config);
        provider.setRestTemplate(restTemplate);
        AICompletionRequest request = createTestCompletionRequest();

        ArgumentCaptor<HttpEntity> httpEntityCaptor = ArgumentCaptor.forClass(HttpEntity.class);

        // Mock successful response
        Map<String, Object> mockResponse = createMockOpenAIResponse();
        when(restTemplate.exchange(
            anyString(),
            eq(HttpMethod.POST),
            httpEntityCaptor.capture(),
            eq(String.class)
        )).thenReturn(new ResponseEntity<>(mockResponse.toString(), HttpStatus.OK));

        // Act
        try {
            provider.getCompletion(request);
        } catch (Exception e) {
            // Response parsing may fail, but we only care about the request
        }

        // Assert
        HttpEntity capturedEntity = httpEntityCaptor.getValue();
        Map<String, Object> requestBody = (Map<String, Object>) capturedEntity.getBody();

        assertNotNull(requestBody, "Request body should not be null");
        assertTrue(requestBody.containsKey("temperature"),
            "Request must include temperature parameter");
        assertEquals(EXPECTED_TEMPERATURE, requestBody.get("temperature"),
            "OpenAI provider must send temperature=0.0");
    }

    // ============================================
    // Test 4: Azure OpenAI Provider Temperature
    // ============================================

    @Test
    @DisplayName("Azure OpenAI Provider should send temperature=0.0 in request payload")
    void testAzureOpenAIProvider_UsesFixedTemperature() throws Exception {
        // Arrange
        AzureOpenAIProvider provider = new AzureOpenAIProvider();
        provider.setConfig(config);
        provider.setRestTemplate(restTemplate);
        AICompletionRequest request = createTestCompletionRequest();

        ArgumentCaptor<HttpEntity> httpEntityCaptor = ArgumentCaptor.forClass(HttpEntity.class);

        // Mock successful response
        Map<String, Object> mockResponse = createMockOpenAIResponse();
        when(restTemplate.exchange(
            anyString(),
            eq(HttpMethod.POST),
            httpEntityCaptor.capture(),
            eq(String.class)
        )).thenReturn(new ResponseEntity<>(mockResponse.toString(), HttpStatus.OK));

        // Act
        try {
            provider.getCompletion(request);
        } catch (Exception e) {
            // Response parsing may fail, but we only care about the request
        }

        // Assert
        HttpEntity capturedEntity = httpEntityCaptor.getValue();
        Map<String, Object> requestBody = (Map<String, Object>) capturedEntity.getBody();

        assertNotNull(requestBody, "Request body should not be null");
        assertTrue(requestBody.containsKey("temperature"),
            "Request must include temperature parameter");
        assertEquals(EXPECTED_TEMPERATURE, requestBody.get("temperature"),
            "Azure OpenAI provider must send temperature=0.0");
    }

    // ============================================
    // Test 5: Anthropic Provider Temperature
    // ============================================

    @Test
    @DisplayName("Anthropic Provider should send temperature=0.0 in request payload")
    void testAnthropicProvider_UsesFixedTemperature() throws Exception {
        // Arrange
        AnthropicProvider provider = new AnthropicProvider();
        provider.setConfig(config);
        provider.setRestTemplate(restTemplate);
        AICompletionRequest request = createTestCompletionRequest();

        ArgumentCaptor<HttpEntity> httpEntityCaptor = ArgumentCaptor.forClass(HttpEntity.class);

        // Mock successful response
        Map<String, Object> mockResponse = createMockAnthropicResponse();
        when(restTemplate.exchange(
            anyString(),
            eq(HttpMethod.POST),
            httpEntityCaptor.capture(),
            eq(String.class)
        )).thenReturn(new ResponseEntity<>(mockResponse.toString(), HttpStatus.OK));

        // Act
        try {
            provider.getCompletion(request);
        } catch (Exception e) {
            // Response parsing may fail, but we only care about the request
        }

        // Assert
        HttpEntity capturedEntity = httpEntityCaptor.getValue();
        Map<String, Object> requestBody = (Map<String, Object>) capturedEntity.getBody();

        assertNotNull(requestBody, "Request body should not be null");
        assertTrue(requestBody.containsKey("temperature"),
            "Request must include temperature parameter");
        assertEquals(EXPECTED_TEMPERATURE, requestBody.get("temperature"),
            "Anthropic provider must send temperature=0.0");
    }

    // ============================================
    // Test 6: Bedrock Provider Temperature
    // ============================================

    @Test
    @DisplayName("Bedrock Provider should send temperature=0.0 in request payload")
    void testBedrockProvider_UsesFixedTemperature() throws Exception {
        // Arrange
        BedrockProvider provider = new BedrockProvider();
        provider.setConfig(config);
        provider.setRestTemplate(restTemplate);
        AICompletionRequest request = createTestCompletionRequest();

        ArgumentCaptor<HttpEntity> httpEntityCaptor = ArgumentCaptor.forClass(HttpEntity.class);

        // Mock successful response
        Map<String, Object> mockResponse = createMockAnthropicResponse();
        when(restTemplate.exchange(
            anyString(),
            eq(HttpMethod.POST),
            httpEntityCaptor.capture(),
            eq(String.class)
        )).thenReturn(new ResponseEntity<>(mockResponse.toString(), HttpStatus.OK));

        // Act
        try {
            provider.getCompletion(request);
        } catch (Exception e) {
            // Response parsing may fail, but we only care about the request
        }

        // Assert
        HttpEntity capturedEntity = httpEntityCaptor.getValue();
        Map<String, Object> requestBody = (Map<String, Object>) capturedEntity.getBody();

        assertNotNull(requestBody, "Request body should not be null");
        assertTrue(requestBody.containsKey("temperature"),
            "Request must include temperature parameter");
        assertEquals(EXPECTED_TEMPERATURE, requestBody.get("temperature"),
            "Bedrock provider must send temperature=0.0");
    }

    // ============================================
    // Test 7: DGPT Service Temperature
    // ============================================

    @Test
    @DisplayName("DGPT Service should hardcode temperature=0.0 in completion payload")
    void testDGPTService_UsesFixedTemperature() throws Exception {
        // Arrange
        DGPTService service = new DGPTService();
        service.setConfig(config);
        service.setRestTemplate(restTemplate);
        service.setRedisTemplate(redisTemplate);

        List<com.tiptech.dela.model.dgpt.DGPTCompletionRequest.Message> messages = Arrays.asList(
            new com.tiptech.dela.model.dgpt.DGPTCompletionRequest.Message("user", "Test message")
        );

        ArgumentCaptor<HttpEntity> httpEntityCaptor = ArgumentCaptor.forClass(HttpEntity.class);

        // Mock successful response
        Map<String, Object> mockResponse = createMockDGPTResponse();
        when(restTemplate.exchange(
            anyString(),
            eq(HttpMethod.POST),
            httpEntityCaptor.capture(),
            any(Class.class)
        )).thenReturn(new ResponseEntity<>(mockResponse, HttpStatus.OK));

        // Act
        try {
            service.getCompletion(
                TEST_USER_EMAIL,
                messages,
                UUID.randomUUID().toString(),
                0,
                "test-feature"
            );
        } catch (Exception e) {
            // Response parsing may fail, but we only care about the request
        }

        // Assert
        HttpEntity capturedEntity = httpEntityCaptor.getValue();
        DGPTCompletionRequest requestBody = (DGPTCompletionRequest) capturedEntity.getBody();

        assertNotNull(requestBody, "Request body should not be null");
        assertNotNull(requestBody.getGptCompletionPayload(),
            "Completion payload should not be null");
        assertEquals(EXPECTED_TEMPERATURE,
            requestBody.getGptCompletionPayload().getTemperature(),
            "DGPT service must hardcode temperature=0.0");
    }

    // ============================================
    // Helper Methods
    // ============================================

    private AICompletionRequest createTestCompletionRequest() {
        AICompletionRequest request = new AICompletionRequest();
        request.setUserEmail(TEST_USER_EMAIL);

        AICompletionRequest.Message message = new AICompletionRequest.Message();
        message.setRole("user");
        message.setContent("Test message");

        request.setMessages(Arrays.asList(message));
        request.setSessionUuid(UUID.randomUUID().toString());
        request.setCompletionIndex(0);
        request.setFeatureTag("test-feature");

        // Temperature is already set to 0.0 by constructor
        return request;
    }

    private Map<String, Object> createMockOpenAIResponse() {
        Map<String, Object> response = new HashMap<>();
        response.put("id", "chatcmpl-test123");
        response.put("object", "chat.completion");
        response.put("created", System.currentTimeMillis() / 1000);
        response.put("model", "gpt-4");

        Map<String, Object> choice = new HashMap<>();
        choice.put("index", 0);
        choice.put("finish_reason", "stop");

        Map<String, String> message = new HashMap<>();
        message.put("role", "assistant");
        message.put("content", "Test response");
        choice.put("message", message);

        response.put("choices", Arrays.asList(choice));

        Map<String, Object> usage = new HashMap<>();
        usage.put("prompt_tokens", 10);
        usage.put("completion_tokens", 5);
        usage.put("total_tokens", 15);
        response.put("usage", usage);

        return response;
    }

    private Map<String, Object> createMockAnthropicResponse() {
        Map<String, Object> response = new HashMap<>();
        response.put("id", "msg_test123");
        response.put("type", "message");
        response.put("role", "assistant");

        Map<String, Object> content = new HashMap<>();
        content.put("type", "text");
        content.put("text", "Test response");
        response.put("content", Arrays.asList(content));

        response.put("model", "claude-3-5-haiku-20241022");
        response.put("stop_reason", "end_turn");

        Map<String, Object> usage = new HashMap<>();
        usage.put("input_tokens", 10);
        usage.put("output_tokens", 5);
        response.put("usage", usage);

        return response;
    }

    private Map<String, Object> createMockDGPTResponse() {
        Map<String, Object> response = new HashMap<>();
        Map<String, Object> completion = createMockOpenAIResponse();
        response.put("completion", completion);
        return response;
    }
}
