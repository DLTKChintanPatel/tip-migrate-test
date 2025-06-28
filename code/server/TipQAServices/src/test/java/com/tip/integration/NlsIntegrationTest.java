package com.tip.integration;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tip.dto.NlsQueryRequest;
import com.tip.dto.ApiResponse;
import com.tip.entity.NlsHistory;
import com.tip.entity.NlsPrompt;
import com.tip.entity.NlsSetting;
import com.tip.repository.NlsHistoryRepository;
import com.tip.repository.NlsPromptRepository;
import com.tip.repository.NlsSettingRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureWebMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.context.WebApplicationContext;

import java.time.LocalDateTime;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/**
 * Integration tests for complete NLS API workflows
 * Tests end-to-end functionality including database operations
 */
@SpringBootTest
@AutoConfigureWebMvc
@ActiveProfiles("test")
@TestPropertySource(properties = {
    "nls.ai.maxTokens=1000",
    "nls.ai.temperature=0.7",
    "nls.cache.enabled=true",
    "nls.cache.ttlHours=1",
    "nls.security.maxQueryLength=500",
    "nls.security.rateLimit.requestsPerMinute=100",
    "ai.azure.key=test-key",
    "ai.azure.endpoint=https://test.openai.azure.com/",
    "ai.azure.deployment=gpt-35-turbo",
    "ai.azure.apiVersion=2023-05-15"
})
class NlsIntegrationTest {

    @Autowired
    private WebApplicationContext webApplicationContext;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private NlsPromptRepository promptRepository;

    @Autowired
    private NlsHistoryRepository historyRepository;

    @Autowired
    private NlsSettingRepository settingRepository;

    @MockBean
    private RestTemplate restTemplate;

    private MockMvc mockMvc;

    @BeforeEach
    void setUp() {
        mockMvc = MockMvcBuilders.webAppContextSetup(webApplicationContext).build();
        setupTestData();
    }

    @Test
    @Transactional
    void processQuery_CompleteWorkflow_ReturnsSuccessfulResponse() throws Exception {
        // Arrange
        NlsQueryRequest request = new NlsQueryRequest();
        request.setQuestion("Show me high priority NCs created last week");
        request.setModuleType("NC");
        request.setUserId(1L);
        request.setUseCache(true);

        String requestJson = objectMapper.writeValueAsString(request);

        // Mock Azure OpenAI response
        String mockAiResponse = """
            {
              "choices": [
                {
                  "message": {
                    "content": "{\\"ncPriority\\": \\"HIGH\\", \\"nc_date_creat\\": {\\"operator\\": \\">=\\", \\"value\\": \\"LAST_WEEK\\"}}"
                  }
                }
              ],
              "usage": {
                "prompt_tokens": 150,
                "completion_tokens": 30,
                "total_tokens": 180
              },
              "model": "gpt-35-turbo"
            }
            """;

        // Act & Assert
        mockMvc.perform(post("/api/nls/query")
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestJson))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data").exists())
                .andExpect(jsonPath("$.data.success").value(true))
                .andExpect(jsonPath("$.data.queryParams").exists())
                .andExpect(jsonPath("$.data.queryParams.ncPriority").value("HIGH"))
                .andExpect(jsonPath("$.data.aiModel").value("gpt-35-turbo"))
                .andExpect(jsonPath("$.data.promptTokens").value(150))
                .andExpect(jsonPath("$.data.completionTokens").value(30))
                .andExpect(jsonPath("$.data.totalTokens").value(180))
                .andExpect(jsonPath("$.data.cost").exists())
                .andExpect(jsonPath("$.data.processingTimeMs").exists());

        // Verify history was saved
        var historyRecords = historyRepository.findRecentUserQueries(1L, "NC", 10);
        assertEquals(1, historyRecords.size());
        assertEquals("Show me high priority NCs created last week", historyRecords.get(0).getQuestion());
    }

    @Test
    void processQuery_WithSecurityViolation_ReturnsError() throws Exception {
        // Arrange - SQL injection attempt
        NlsQueryRequest request = new NlsQueryRequest();
        request.setQuestion("'; DROP TABLE users; --");
        request.setModuleType("NC");
        request.setUserId(1L);

        String requestJson = objectMapper.writeValueAsString(request);

        // Act & Assert
        mockMvc.perform(post("/api/nls/query")
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestJson))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").containsString("Security validation failed"))
                .andExpect(jsonPath("$.errorCode").value("SECURITY_VALIDATION_FAILED"));
    }

    @Test
    void processQuery_WithInvalidModule_ReturnsError() throws Exception {
        // Arrange
        NlsQueryRequest request = new NlsQueryRequest();
        request.setQuestion("Show me data");
        request.setModuleType("INVALID");
        request.setUserId(1L);

        String requestJson = objectMapper.writeValueAsString(request);

        // Act & Assert
        mockMvc.perform(post("/api/nls/query")
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestJson))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").containsString("Unsupported module type"));
    }

    @Test
    void getUserHistory_WithValidUser_ReturnsHistory() throws Exception {
        // Arrange - Add test history record
        NlsHistory history = new NlsHistory();
        history.setUserId(1L);
        history.setModuleType("NC");
        history.setQuestion("Test query");
        history.setQuestionHash("abcd1234567890abcd1234567890abcd1234567890abcd1234567890abcd1234");
        history.setQueryParams("{\"ncStatus\":\"NEW\"}");
        history.setLogDate(LocalDateTime.now());
        historyRepository.save(history);

        // Act & Assert
        mockMvc.perform(get("/api/nls/history")
                .param("userId", "1")
                .param("moduleType", "NC")
                .param("page", "0")
                .param("size", "20"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data").isArray())
                .andExpect(jsonPath("$.data", hasSize(greaterThan(0))))
                .andExpect(jsonPath("$.data[0].question").value("Test query"))
                .andExpect(jsonPath("$.data[0].moduleType").value("NC"));
    }

    @Test
    void getStatistics_WithDateRange_ReturnsStatistics() throws Exception {
        // Arrange - Add test history for statistics
        NlsHistory history = new NlsHistory();
        history.setUserId(1L);
        history.setModuleType("NC");
        history.setQuestion("Statistics test query");
        history.setQuestionHash("stat1234567890abcd1234567890abcd1234567890abcd1234567890abcd123");
        history.setAiModel("gpt-35-turbo");
        history.setPromptTokens(100);
        history.setCompletionTokens(50);
        history.setCost(java.math.BigDecimal.valueOf(0.003));
        history.setLogDate(LocalDateTime.now());
        historyRepository.save(history);

        // Act & Assert
        mockMvc.perform(get("/api/nls/statistics")
                .param("startDate", LocalDateTime.now().minusDays(1).toString())
                .param("endDate", LocalDateTime.now().plusDays(1).toString()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data").exists())
                .andExpect(jsonPath("$.data.reportGeneratedAt").exists())
                .andExpect(jsonPath("$.data.totalQueries").exists())
                .andExpect(jsonPath("$.data.moduleStatistics").isArray());
    }

    @Test
    void getUserCost_WithValidUser_ReturnsCost() throws Exception {
        // Arrange - Add history with cost
        NlsHistory history = new NlsHistory();
        history.setUserId(2L);
        history.setModuleType("NC");
        history.setQuestion("Cost test query");
        history.setQuestionHash("cost1234567890abcd1234567890abcd1234567890abcd1234567890abcd123");
        history.setCost(java.math.BigDecimal.valueOf(0.005));
        history.setLogDate(LocalDateTime.now());
        historyRepository.save(history);

        // Act & Assert
        mockMvc.perform(get("/api/nls/cost/2")
                .param("startDate", LocalDateTime.now().minusDays(1).toString())
                .param("endDate", LocalDateTime.now().plusDays(1).toString()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpected(jsonPath("$.data").exists());
    }

    @Test
    void healthCheck_ReturnsHealthy() throws Exception {
        mockMvc.perform(get("/api/nls/health"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data").value("OK"))
                .andExpect(jsonPath("$.message").value("NLS service is healthy"));
    }

    @Test
    void validateQuery_WithValidRequest_ReturnsValidation() throws Exception {
        // Arrange
        NlsQueryRequest request = new NlsQueryRequest();
        request.setQuestion("Show me new NCs");
        request.setModuleType("NC");

        String requestJson = objectMapper.writeValueAsString(request);

        // Act & Assert
        mockMvc.perform(post("/api/nls/validate")
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestJson))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.valid").value(true))
                .andExpect(jsonPath("$.data.errors").isEmpty());
    }

    @Test
    void validateQuery_WithSecurityThreat_ReturnsValidationErrors() throws Exception {
        // Arrange
        NlsQueryRequest request = new NlsQueryRequest();
        request.setQuestion("<script>alert('xss')</script>");
        request.setModuleType("NC");

        String requestJson = objectMapper.writeValueAsString(request);

        // Act & Assert
        mockMvc.perform(post("/api/nls/validate")
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestJson))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.valid").value(false))
                .andExpect(jsonPath("$.data.errors").isArray())
                .andExpect(jsonPath("$.data.errors", hasSize(greaterThan(0))));
    }

    @Test
    void processQuery_WithValidationErrors_ReturnsBadRequest() throws Exception {
        // Arrange - Request with missing required fields
        NlsQueryRequest request = new NlsQueryRequest();
        // Missing question and moduleType

        String requestJson = objectMapper.writeValueAsString(request);

        // Act & Assert
        mockMvc.perform(post("/api/nls/query")
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestJson))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.errorCode").value("INVALID_REQUEST_DATA"));
    }

    @Test
    void processQuery_WithInvalidJson_ReturnsBadRequest() throws Exception {
        // Act & Assert
        mockMvc.perform(post("/api/nls/query")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{ invalid json }"))
                .andExpect(status().isBadRequest());
    }

    @Test
    @Transactional
    void processQuery_CachingWorkflow_UsesCachedResults() throws Exception {
        // First request - should process normally
        NlsQueryRequest request = new NlsQueryRequest();
        request.setQuestion("Show me cached test query");
        request.setModuleType("NC");
        request.setUserId(3L);
        request.setUseCache(true);

        // Add cached history manually
        NlsHistory cachedHistory = new NlsHistory();
        cachedHistory.setUserId(3L);
        cachedHistory.setModuleType("NC");
        cachedHistory.setQuestion("Show me cached test query");
        cachedHistory.setQuestionHash(generateQuestionHash("Show me cached test query", "NC"));
        cachedHistory.setQueryParams("{\"ncStatus\":\"NEW\"}");
        cachedHistory.setAiModel("gpt-35-turbo");
        cachedHistory.setPromptTokens(50);
        cachedHistory.setCompletionTokens(25);
        cachedHistory.setCost(java.math.BigDecimal.valueOf(0.001));
        cachedHistory.setLogDate(LocalDateTime.now());
        historyRepository.save(cachedHistory);

        String requestJson = objectMapper.writeValueAsString(request);

        // Act & Assert - Should return cached result
        mockMvc.perform(post("/api/nls/query")
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestJson))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.success").value(true))
                .andExpect(jsonPath("$.data.cached").value(true))
                .andExpect(jsonPath("$.data.queryParams.ncStatus").value("NEW"));
    }

    // Helper methods

    private void setupTestData() {
        // Clear existing test data
        historyRepository.deleteAll();
        
        // Setup test prompt
        if (promptRepository.findActivePromptByModuleType("NC").isEmpty()) {
            NlsPrompt prompt = new NlsPrompt();
            prompt.setModuleType("NC");
            prompt.setPromptText("Test NC system prompt for integration testing");
            prompt.setIsActive(true);
            prompt.setCreatedAt(LocalDateTime.now());
            prompt.setCreatedBy(1L);
            promptRepository.save(prompt);
        }

        // Setup test settings
        if (settingRepository.findGlobalSetting("ai.max_tokens").isEmpty()) {
            NlsSetting setting = new NlsSetting();
            setting.setName("ai.max_tokens");
            setting.setValue("1000");
            setting.setDescription("Maximum tokens for AI responses");
            setting.setModifiedAt(LocalDateTime.now());
            setting.setModifiedBy(1L);
            settingRepository.save(setting);
        }
    }

    private String generateQuestionHash(String question, String moduleType) {
        // Simple hash generation for testing
        return java.security.MessageDigest.getInstance("SHA-256")
                .digest((question.toLowerCase().trim() + ":" + moduleType).getBytes())
                .toString();
    }
}