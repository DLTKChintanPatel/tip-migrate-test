package com.tip.service;

import com.tip.dto.nls.*;
import com.tip.entity.NlsHistory;
import com.tip.entity.NlsPrompt;
import com.tip.repository.NlsHistoryRepository;
import com.tip.repository.NlsPromptRepository;
import com.tip.service.nls.ModuleConfig;
import com.tip.service.nls.NlsSecurityValidator;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.PageRequest;

import java.time.LocalDateTime;
import java.util.*;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class NlsServiceTest {

    @Mock
    private AiService aiService;

    @Mock
    private NlsHistoryRepository historyRepository;

    @Mock
    private NlsPromptRepository promptRepository;

    @Mock
    private NlsSecurityValidator securityValidator;

    @Mock
    private ModuleConfig moduleConfig;

    @InjectMocks
    private NlsService nlsService;

    private NlsRequest testRequest;
    private AiResponse testAiResponse;
    private Map<String, Object> testParams;

    @BeforeEach
    void setUp() {
        // Setup test data
        testRequest = new NlsRequest();
        testRequest.setQuery("Show me high priority NCs created last week");
        testRequest.setModuleType("NC");
        testRequest.setUserId("testuser");
        testRequest.setBusinessUnit("TEST_BU");

        testAiResponse = new AiResponse();
        testAiResponse.setContent("{\"ncPriority\": \"HIGH\", \"nc_date_creat\": {\"operator\": \">=\", \"value\": \"LAST_WEEK\"}}");
        testAiResponse.setModelName("gpt-35-turbo");
        testAiResponse.setPromptTokens(150);
        testAiResponse.setCompletionTokens(75);
        testAiResponse.setCost(0.00015);

        testParams = new HashMap<>();
        testParams.put("ncPriority", "HIGH");
        Map<String, Object> dateCondition = new HashMap<>();
        dateCondition.put("operator", ">=");
        dateCondition.put("value", "LAST_WEEK");
        testParams.put("nc_date_creat", dateCondition);

        // Setup module config mock
        List<ModuleConfig> moduleConfigs = Arrays.asList(moduleConfig);
        when(moduleConfig.getModuleType()).thenReturn("NC");
        
        // Use reflection to set the moduleConfigs field in NlsService
        try {
            java.lang.reflect.Field field = NlsService.class.getDeclaredField("moduleConfigs");
            field.setAccessible(true);
            Map<String, ModuleConfig> configMap = Map.of("NC", moduleConfig);
            field.set(nlsService, configMap);
        } catch (Exception e) {
            fail("Failed to set moduleConfigs field");
        }
    }

    @Test
    void testProcessQuery_SuccessfulFlow() {
        // Given
        when(moduleConfig.getSystemPrompt(anyString(), anyString())).thenReturn("System prompt for NC");
        when(moduleConfig.parseAiResponse(anyString())).thenReturn(testParams);
        when(moduleConfig.convertToModuleQuery(any())).thenReturn(new Object()); // Mock query object
        when(aiService.sendRequest(anyString(), anyString())).thenReturn(testAiResponse);
        when(historyRepository.findByQuestionHashAndUserIdAndModuleType(anyString(), anyLong(), anyString()))
                .thenReturn(Optional.empty());
        when(historyRepository.save(any(NlsHistory.class))).thenReturn(new NlsHistory());
        doNothing().when(securityValidator).validateQueryParams(anyString(), any());

        // When
        NlsResponse response = nlsService.processQuery(testRequest);

        // Then
        assertNotNull(response);
        assertNotNull(response.getQueryParams());
        assertFalse(response.getFromCache());
        assertEquals("info", response.getMessageType());

        // Verify interactions
        verify(moduleConfig).getSystemPrompt(testRequest.getUserId(), testRequest.getBusinessUnit());
        verify(aiService).sendRequest(testRequest.getQuery(), "System prompt for NC");
        verify(moduleConfig).parseAiResponse(testAiResponse.getContent());
        verify(securityValidator).validateQueryParams(testRequest.getModuleType(), testParams);
        verify(moduleConfig).convertToModuleQuery(testParams);
        verify(historyRepository).save(any(NlsHistory.class));
    }

    @Test
    void testProcessQuery_FromCache() {
        // Given
        NlsHistory cachedHistory = new NlsHistory();
        cachedHistory.setHistoryId(1L);
        cachedHistory.setQueryParams("{\"ncPriority\": \"HIGH\"}");
        cachedHistory.setLogDate(LocalDateTime.now());
        
        when(historyRepository.findByQuestionHashAndUserIdAndModuleType(anyString(), anyLong(), anyString()))
                .thenReturn(Optional.of(cachedHistory));
        when(moduleConfig.convertToModuleQuery(any())).thenReturn(new Object());

        // When
        NlsResponse response = nlsService.processQuery(testRequest);

        // Then
        assertNotNull(response);
        assertNotNull(response.getQueryParams());
        assertTrue(response.getFromCache());
        assertEquals("info", response.getMessageType());

        // Verify AI service was not called
        verify(aiService, never()).sendRequest(anyString(), anyString());
    }

    @Test
    void testProcessQuery_InvalidModuleType() {
        // Given
        testRequest.setModuleType("INVALID");

        // When & Then
        assertThrows(IllegalArgumentException.class, () -> {
            nlsService.processQuery(testRequest);
        });
    }

    @Test
    void testProcessQuery_AiServiceException() {
        // Given
        when(moduleConfig.getSystemPrompt(anyString(), anyString())).thenReturn("System prompt");
        when(aiService.sendRequest(anyString(), anyString())).thenThrow(new AiServiceException("AI service error", new RuntimeException()));
        when(historyRepository.findByQuestionHashAndUserIdAndModuleType(anyString(), anyLong(), anyString()))
                .thenReturn(Optional.empty());

        // When & Then
        assertThrows(NlsProcessingException.class, () -> {
            nlsService.processQuery(testRequest);
        });
    }

    @Test
    void testProcessQuery_SecurityValidationException() {
        // Given
        when(moduleConfig.getSystemPrompt(anyString(), anyString())).thenReturn("System prompt");
        when(moduleConfig.parseAiResponse(anyString())).thenReturn(testParams);
        when(aiService.sendRequest(anyString(), anyString())).thenReturn(testAiResponse);
        when(historyRepository.findByQuestionHashAndUserIdAndModuleType(anyString(), anyLong(), anyString()))
                .thenReturn(Optional.empty());
        doThrow(new SecurityValidationException("Invalid field detected"))
                .when(securityValidator).validateQueryParams(anyString(), any());

        // When & Then
        assertThrows(NlsProcessingException.class, () -> {
            nlsService.processQuery(testRequest);
        });
    }

    @Test
    void testProcessQuery_ParseException() {
        // Given
        when(moduleConfig.getSystemPrompt(anyString(), anyString())).thenReturn("System prompt");
        when(moduleConfig.parseAiResponse(anyString())).thenThrow(new ParseException("Invalid JSON", 0));
        when(aiService.sendRequest(anyString(), anyString())).thenReturn(testAiResponse);
        when(historyRepository.findByQuestionHashAndUserIdAndModuleType(anyString(), anyLong(), anyString()))
                .thenReturn(Optional.empty());

        // When & Then
        assertThrows(NlsProcessingException.class, () -> {
            nlsService.processQuery(testRequest);
        });
    }

    @Test
    void testGetUserHistory_Success() {
        // Given
        List<NlsHistory> mockHistory = Arrays.asList(
                createMockHistory(1L, "Query 1", LocalDateTime.now().minusHours(1)),
                createMockHistory(2L, "Query 2", LocalDateTime.now().minusHours(2))
        );
        when(historyRepository.findByUserIdAndModuleTypeOrderByLogDateDesc(anyLong(), anyString(), any(PageRequest.class)))
                .thenReturn(mockHistory);

        // When
        NlsHistoryResponse response = nlsService.getUserHistory("testuser", "NC");

        // Then
        assertNotNull(response);
        assertNotNull(response.getQuestions());
        assertEquals(2, response.getQuestions().size());
        assertEquals("Query 1", response.getQuestions().get(0).getQuestion());
        assertEquals("Query 2", response.getQuestions().get(1).getQuestion());

        verify(historyRepository).findByUserIdAndModuleTypeOrderByLogDateDesc(anyLong(), eq("NC"), any(PageRequest.class));
    }

    @Test
    void testGetUserHistory_EmptyHistory() {
        // Given
        when(historyRepository.findByUserIdAndModuleTypeOrderByLogDateDesc(anyLong(), anyString(), any(PageRequest.class)))
                .thenReturn(Collections.emptyList());

        // When
        NlsHistoryResponse response = nlsService.getUserHistory("testuser", "NC");

        // Then
        assertNotNull(response);
        assertNotNull(response.getQuestions());
        assertTrue(response.getQuestions().isEmpty());
    }

    @Test
    void testGenerateQuestionHash_ConsistentHashing() {
        // Given
        String query1 = "Show me high priority NCs";
        String query2 = "SHOW ME HIGH PRIORITY NCS";
        String query3 = "  Show me high priority NCs  ";

        // When
        String hash1 = invokePrivateMethod("generateQuestionHash", query1);
        String hash2 = invokePrivateMethod("generateQuestionHash", query2);
        String hash3 = invokePrivateMethod("generateQuestionHash", query3);

        // Then
        assertEquals(hash1, hash2); // Case insensitive
        assertEquals(hash1, hash3); // Whitespace trimmed
        assertNotNull(hash1);
        assertEquals(64, hash1.length()); // SHA-256 produces 64-character hex string
    }

    @Test
    void testSaveToHistory_ProperDataSaving() {
        // Given
        when(moduleConfig.getSystemPrompt(anyString(), anyString())).thenReturn("System prompt");
        when(moduleConfig.parseAiResponse(anyString())).thenReturn(testParams);
        when(moduleConfig.convertToModuleQuery(any())).thenReturn(new Object());
        when(aiService.sendRequest(anyString(), anyString())).thenReturn(testAiResponse);
        when(historyRepository.findByQuestionHashAndUserIdAndModuleType(anyString(), anyLong(), anyString()))
                .thenReturn(Optional.empty());
        
        ArgumentCaptor<NlsHistory> historyCaptor = ArgumentCaptor.forClass(NlsHistory.class);
        when(historyRepository.save(historyCaptor.capture())).thenReturn(new NlsHistory());
        doNothing().when(securityValidator).validateQueryParams(anyString(), any());

        // When
        nlsService.processQuery(testRequest);

        // Then
        NlsHistory savedHistory = historyCaptor.getValue();
        assertNotNull(savedHistory);
        assertEquals(testRequest.getModuleType(), savedHistory.getModuleType());
        assertEquals(testRequest.getQuery(), savedHistory.getQuestion());
        assertNotNull(savedHistory.getQuestionHash());
        assertNotNull(savedHistory.getQueryParams());
        assertEquals(testAiResponse.getPromptTokens(), savedHistory.getPromptTokens());
        assertEquals(testAiResponse.getCompletionTokens(), savedHistory.getCompletionTokens());
        assertEquals(testAiResponse.getCost(), savedHistory.getCost());
    }

    @Test
    void testProcessQuery_RateLimiting() {
        // This test would verify rate limiting functionality if implemented
        // For now, it's a placeholder for future rate limiting features
        
        // Given - simulate many requests from same user
        when(moduleConfig.getSystemPrompt(anyString(), anyString())).thenReturn("System prompt");
        when(moduleConfig.parseAiResponse(anyString())).thenReturn(testParams);
        when(moduleConfig.convertToModuleQuery(any())).thenReturn(new Object());
        when(aiService.sendRequest(anyString(), anyString())).thenReturn(testAiResponse);
        when(historyRepository.findByQuestionHashAndUserIdAndModuleType(anyString(), anyLong(), anyString()))
                .thenReturn(Optional.empty());
        when(historyRepository.save(any(NlsHistory.class))).thenReturn(new NlsHistory());
        doNothing().when(securityValidator).validateQueryParams(anyString(), any());

        // When & Then - multiple requests should succeed (no rate limiting implemented yet)
        for (int i = 0; i < 5; i++) {
            assertDoesNotThrow(() -> nlsService.processQuery(testRequest));
        }
    }

    // Helper methods
    private NlsHistory createMockHistory(Long id, String question, LocalDateTime logDate) {
        NlsHistory history = new NlsHistory();
        history.setHistoryId(id);
        history.setQuestion(question);
        history.setLogDate(logDate);
        history.setModuleType("NC");
        history.setUserId(1L);
        return history;
    }

    private String invokePrivateMethod(String methodName, String parameter) {
        try {
            java.lang.reflect.Method method = NlsService.class.getDeclaredMethod(methodName, String.class);
            method.setAccessible(true);
            return (String) method.invoke(nlsService, parameter);
        } catch (Exception e) {
            fail("Failed to invoke private method: " + methodName);
            return null;
        }
    }

    // Custom exception classes for testing
    public static class SecurityValidationException extends RuntimeException {
        public SecurityValidationException(String message) {
            super(message);
        }
    }

    public static class AiServiceException extends RuntimeException {
        public AiServiceException(String message, Throwable cause) {
            super(message, cause);
        }
    }

    public static class NlsProcessingException extends RuntimeException {
        public NlsProcessingException(String message, Throwable cause) {
            super(message, cause);
        }
    }

    public static class ParseException extends Exception {
        public ParseException(String message, int errorOffset) {
            super(message);
        }
    }
}