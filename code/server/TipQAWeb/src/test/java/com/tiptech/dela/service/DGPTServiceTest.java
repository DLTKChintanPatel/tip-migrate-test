package com.tiptech.dela.service;

import com.tiptech.dela.config.DelaConfiguration;
import com.tiptech.dela.model.dgpt.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.mockito.junit.jupiter.MockitoSettings;
import org.mockito.quality.Strictness;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.core.ValueOperations;
import org.springframework.http.*;
import org.springframework.web.client.RestTemplate;

import java.time.Duration;
import java.util.*;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

/**
 * Integration tests for DGPTService
 * Tests JWT authentication, completion, and embeddings functionality
 */
@ExtendWith(MockitoExtension.class)
@MockitoSettings(strictness = Strictness.LENIENT)
class DGPTServiceTest {

    @Mock
    private DelaConfiguration config;

    @Mock
    private RestTemplate restTemplate;

    @Mock
    private RedisTemplate<String, String> redisTemplate;

    @Mock
    private ValueOperations<String, String> valueOperations;

    @InjectMocks
    private DGPTService dgptService;

    private static final String TEST_USER_EMAIL = "test@deltek.com";
    private static final String TEST_JWT = "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.test.token";
    private static final String TEST_BEARER_TOKEN = "test-bearer-token";

    @BeforeEach
    void setUp() {
        // Mock DelaConfiguration
        when(config.getDgptAuthEndpoint()).thenReturn("https://dda.tst.engdeltek.com/auth/v1/user_token/tip");
        when(config.getDgptCompletionEndpoint()).thenReturn("https://dda.tst.engdeltek.com/dgpt/v1/completion");
        when(config.getDgptEmbeddingsEndpoint()).thenReturn("https://dda.tst.engdeltek.com/dgpt/v1/embeddings");
        when(config.getDgptCapabilitiesEndpoint()).thenReturn("https://dda.tst.engdeltek.com/dgpt/v1/capabilities");
        when(config.getDgptSystemBearerToken()).thenReturn(TEST_BEARER_TOKEN);
        when(config.getDgptJwtCacheDurationMinutes()).thenReturn(55);
        when(config.getDgptPreferredCompletionModel()).thenReturn("gpt4o-mini");
        when(config.getDgptPreferredEmbeddingModel()).thenReturn("text-embedding-3-large");
        when(config.getDgptRequestTimeoutSeconds()).thenReturn(120);

        // Mock Redis operations
        when(redisTemplate.opsForValue()).thenReturn(valueOperations);
    }

    @Test
    void testGetUserJWT_FetchNewToken() {
        // Arrange
        when(valueOperations.get(anyString())).thenReturn(null); // No cached token

        Map<String, Object> authResponse = new HashMap<>();
        authResponse.put("token", TEST_JWT);

        ResponseEntity<Map> responseEntity = new ResponseEntity<>(authResponse, HttpStatus.OK);
        when(restTemplate.exchange(
            anyString(),
            eq(HttpMethod.POST),
            any(HttpEntity.class),
            eq(Map.class)
        )).thenReturn(responseEntity);

        // Act
        String jwt = dgptService.getUserJWT(TEST_USER_EMAIL);

        // Assert
        assertNotNull(jwt);
        assertEquals(TEST_JWT, jwt);
        verify(valueOperations).set(
            eq("dgpt:jwt:" + TEST_USER_EMAIL),
            eq(TEST_JWT),
            eq(Duration.ofMinutes(55))
        );
    }

    @Test
    void testGetUserJWT_UseCachedToken() {
        // Arrange
        when(valueOperations.get("dgpt:jwt:" + TEST_USER_EMAIL)).thenReturn(TEST_JWT);

        // Act
        String jwt = dgptService.getUserJWT(TEST_USER_EMAIL);

        // Assert
        assertNotNull(jwt);
        assertEquals(TEST_JWT, jwt);
        verify(restTemplate, never()).exchange(
            anyString(),
            any(HttpMethod.class),
            any(HttpEntity.class),
            any(Class.class)
        );
    }

    @Test
    void testGetCompletion_Success() {
        // Arrange
        when(valueOperations.get(anyString())).thenReturn(TEST_JWT);

        List<DGPTCompletionRequest.Message> messages = Arrays.asList(
            new DGPTCompletionRequest.Message("system", "You are a helpful assistant"),
            new DGPTCompletionRequest.Message("user", "What is 3+3?")
        );

        DGPTCompletionResponse mockResponse = createMockCompletionResponse("3 + 3 equals 6.");
        ResponseEntity<DGPTCompletionResponse> responseEntity =
            new ResponseEntity<>(mockResponse, HttpStatus.OK);

        when(restTemplate.exchange(
            anyString(),
            eq(HttpMethod.POST),
            any(HttpEntity.class),
            eq(DGPTCompletionResponse.class)
        )).thenReturn(responseEntity);

        // Act
        DGPTCompletionResponse response = dgptService.getCompletion(
            TEST_USER_EMAIL,
            messages,
            UUID.randomUUID().toString(),
            0,
            "test-feature"
        );

        // Assert
        assertNotNull(response);
        assertNotNull(response.getCompletion());
        assertEquals("3 + 3 equals 6.",
            response.getCompletion().getChoices().get(0).getMessage().getContent());
    }

    @Test
    void testGetEmbeddings_Success() {
        // Arrange
        when(valueOperations.get(anyString())).thenReturn(TEST_JWT);

        List<Double> mockEmbedding = new ArrayList<>();
        for (int i = 0; i < 3072; i++) {
            mockEmbedding.add(Math.random());
        }

        DGPTEmbeddingsResponse mockResponse = createMockEmbeddingsResponse(mockEmbedding);
        ResponseEntity<DGPTEmbeddingsResponse> responseEntity =
            new ResponseEntity<>(mockResponse, HttpStatus.OK);

        when(restTemplate.exchange(
            anyString(),
            eq(HttpMethod.POST),
            any(HttpEntity.class),
            eq(DGPTEmbeddingsResponse.class)
        )).thenReturn(responseEntity);

        // Act
        List<Double> embeddings = dgptService.getEmbeddings(
            TEST_USER_EMAIL,
            "Test text for embeddings",
            "test-feature"
        );

        // Assert
        assertNotNull(embeddings);
        assertEquals(3072, embeddings.size());
    }

    @Test
    void testGetCapabilities_Success() {
        // Arrange
        when(valueOperations.get(anyString())).thenReturn(TEST_JWT);

        Map<String, Object> mockCapabilities = createMockCapabilities();
        ResponseEntity<Map> responseEntity = new ResponseEntity<>(mockCapabilities, HttpStatus.OK);

        when(restTemplate.exchange(
            anyString(),
            eq(HttpMethod.GET),
            any(HttpEntity.class),
            eq(Map.class)
        )).thenReturn(responseEntity);

        // Act
        Map<String, Object> capabilities = dgptService.getCapabilities(TEST_USER_EMAIL);

        // Assert
        assertNotNull(capabilities);
        assertTrue(capabilities.containsKey("models"));
        List<Map<String, String>> models = (List<Map<String, String>>) capabilities.get("models");
        assertFalse(models.isEmpty());
    }

    @Test
    void testInvalidateUserJWT() {
        // Act
        dgptService.invalidateUserJWT(TEST_USER_EMAIL);

        // Assert
        verify(redisTemplate).delete("dgpt:jwt:" + TEST_USER_EMAIL);
    }

    // Helper methods to create mock responses

    private DGPTCompletionResponse createMockCompletionResponse(String content) {
        DGPTCompletionResponse response = new DGPTCompletionResponse();
        DGPTCompletionResponse.Completion completion = new DGPTCompletionResponse.Completion();
        completion.setId("chatcmpl-test123");
        completion.setModel("gpt-4o-mini-2024-07-18");
        completion.setCreated(System.currentTimeMillis() / 1000);

        DGPTCompletionResponse.Choice choice = new DGPTCompletionResponse.Choice();
        choice.setIndex(0);
        choice.setFinishReason("stop");

        DGPTCompletionResponse.Message message = new DGPTCompletionResponse.Message();
        message.setRole("assistant");
        message.setContent(content);
        choice.setMessage(message);

        completion.setChoices(Arrays.asList(choice));

        DGPTCompletionResponse.Usage usage = new DGPTCompletionResponse.Usage();
        usage.setPromptTokens(23);
        usage.setCompletionTokens(9);
        usage.setTotalTokens(32);
        completion.setUsage(usage);

        response.setCompletion(completion);
        return response;
    }

    private DGPTEmbeddingsResponse createMockEmbeddingsResponse(List<Double> embeddingVector) {
        DGPTEmbeddingsResponse response = new DGPTEmbeddingsResponse();
        DGPTEmbeddingsResponse.Embeddings embeddings = new DGPTEmbeddingsResponse.Embeddings();
        embeddings.setObject("list");
        embeddings.setModel("text-embedding-3-large");

        DGPTEmbeddingsResponse.EmbeddingData data = new DGPTEmbeddingsResponse.EmbeddingData();
        data.setObject("embedding");
        data.setIndex(0);
        data.setEmbedding(embeddingVector);

        embeddings.setData(Arrays.asList(data));

        DGPTEmbeddingsResponse.Usage usage = new DGPTEmbeddingsResponse.Usage();
        usage.setPromptTokens(10);
        usage.setTotalTokens(10);
        embeddings.setUsage(usage);

        response.setEmbeddings(embeddings);
        return response;
    }

    private Map<String, Object> createMockCapabilities() {
        Map<String, Object> capabilities = new HashMap<>();
        List<Map<String, String>> models = new ArrayList<>();

        Map<String, String> model1 = new HashMap<>();
        model1.put("name", "gpt4o-mini");
        model1.put("capability", "completion");
        models.add(model1);

        Map<String, String> model2 = new HashMap<>();
        model2.put("name", "gpt4o");
        model2.put("capability", "completion");
        models.add(model2);

        Map<String, String> model3 = new HashMap<>();
        model3.put("name", "text-embedding-3-large");
        model3.put("capability", "embedding");
        models.add(model3);

        Map<String, String> model4 = new HashMap<>();
        model4.put("name", "text-embedding-3-small");
        model4.put("capability", "embedding");
        models.add(model4);

        capabilities.put("models", models);
        return capabilities;
    }
}
