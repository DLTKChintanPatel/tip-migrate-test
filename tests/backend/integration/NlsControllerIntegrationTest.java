package com.tip.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tip.dto.nls.NlsRequest;
import com.tip.dto.nls.NlsResponse;
import com.tip.service.NlsService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(NlsController.class)
class NlsControllerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private NlsService nlsService;

    @Autowired
    private ObjectMapper objectMapper;

    private NlsRequest testRequest;
    private NlsResponse testResponse;

    @BeforeEach
    void setUp() {
        testRequest = new NlsRequest();
        testRequest.setQuery("Show me high priority NCs created last week");
        testRequest.setModuleType("NC");
        testRequest.setUserId("testuser");
        testRequest.setBusinessUnit("TEST_BU");

        testResponse = NlsResponse.success("query123", new Object());
        testResponse.setPromptTokens(150);
        testResponse.setCompletionTokens(75);
        testResponse.setCost(0.00015);
        testResponse.setFromCache(false);
    }

    @Test
    void testSearch_SuccessfulRequest() throws Exception {
        // Given
        when(nlsService.processQuery(any(NlsRequest.class))).thenReturn(testResponse);

        // When & Then
        MvcResult result = mockMvc.perform(post("/api/nls/search")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testRequest)))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.queryId").value("query123"))
                .andExpect(jsonPath("$.messageType").value("info"))
                .andExpect(jsonPath("$.fromCache").value(false))
                .andExpect(jsonPath("$.promptTokens").value(150))
                .andExpect(jsonPath("$.completionTokens").value(75))
                .andExpect(jsonPath("$.cost").value(0.00015))
                .andReturn();

        // Verify service was called
        verify(nlsService, times(1)).processQuery(any(NlsRequest.class));
    }

    @Test
    void testSearch_CachedResult() throws Exception {
        // Given
        testResponse = NlsResponse.cached("query123", new Object());
        when(nlsService.processQuery(any(NlsRequest.class))).thenReturn(testResponse);

        // When & Then
        mockMvc.perform(post("/api/nls/search")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testRequest)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.queryId").value("query123"))
                .andExpect(jsonPath("$.fromCache").value(true))
                .andExpect(jsonPath("$.message").value("Result from cache"));
    }

    @Test
    void testSearch_EmptyQuery() throws Exception {
        // Given
        testRequest.setQuery("");

        // When & Then
        mockMvc.perform(post("/api/nls/search")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testRequest)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.messageType").value("error"))
                .andExpect(jsonPath("$.message").value(containsString("Query cannot be empty")));

        // Verify service was not called
        verify(nlsService, never()).processQuery(any(NlsRequest.class));
    }

    @Test
    void testSearch_EmptyModuleType() throws Exception {
        // Given
        testRequest.setModuleType("");

        // When & Then
        mockMvc.perform(post("/api/nls/search")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testRequest)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.messageType").value("error"))
                .andExpect(jsonPath("$.message").value(containsString("Module type cannot be empty")));
    }

    @Test
    void testSearch_EmptyUserId() throws Exception {
        // Given
        testRequest.setUserId("");

        // When & Then
        mockMvc.perform(post("/api/nls/search")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testRequest)))
                .andExpected(status().isBadRequest())
                .andExpected(jsonPath("$.messageType").value("error"))
                .andExpected(jsonPath("$.message").value(containsString("User ID cannot be empty")));
    }

    @Test
    void testSearch_QueryTooLong() throws Exception {
        // Given
        testRequest.setQuery("A".repeat(501)); // Exceeds 500 character limit

        // When & Then
        mockMvc.perform(post("/api/nls/search")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testRequest)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.messageType").value("error"))
                .andExpect(jsonPath("$.message").value(containsString("Query too long")));
    }

    @Test
    void testSearch_InvalidJson() throws Exception {
        // When & Then
        mockMvc.perform(post("/api/nls/search")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{invalid json}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void testSearch_MissingRequestBody() throws Exception {
        // When & Then
        mockMvc.perform(post("/api/nls/search")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isBadRequest());
    }

    @Test
    void testSearch_ServiceException() throws Exception {
        // Given
        when(nlsService.processQuery(any(NlsRequest.class)))
                .thenThrow(new RuntimeException("Service error"));

        // When & Then
        mockMvc.perform(post("/api/nls/search")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testRequest)))
                .andExpect(status().isInternalServerError())
                .andExpect(jsonPath("$.messageType").value("error"))
                .andExpect(jsonPath("$.message").value(containsString("unexpected error occurred")));
    }

    @Test
    void testSearch_ProcessingException() throws Exception {
        // Given
        when(nlsService.processQuery(any(NlsRequest.class)))
                .thenThrow(new NlsProcessingException("Processing failed", new RuntimeException()));

        // When & Then
        mockMvc.perform(post("/api/nls/search")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testRequest)))
                .andExpect(status().isInternalServerError())
                .andExpect(jsonPath("$.messageType").value("error"))
                .andExpect(jsonPath("$.message").value("Search processing failed. Please try again."));
    }

    @Test
    void testSearch_UnsupportedMediaType() throws Exception {
        // When & Then
        mockMvc.perform(post("/api/nls/search")
                .contentType(MediaType.TEXT_PLAIN)
                .content("plain text"))
                .andExpect(status().isUnsupportedMediaType());
    }

    @Test
    void testSearch_MethodNotAllowed() throws Exception {
        // When & Then
        mockMvc.perform(get("/api/nls/search"))
                .andExpect(status().isMethodNotAllowed());
    }

    @Test
    void testGetHistory_Success() throws Exception {
        // Given
        String userId = "testuser";
        String moduleType = "NC";
        // Mock history response would be set up here

        // When & Then
        mockMvc.perform(get("/api/nls/history")
                .param("userId", userId)
                .param("moduleType", moduleType))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON));

        verify(nlsService, times(1)).getUserHistory(userId, moduleType);
    }

    @Test
    void testGetHistory_WithLimit() throws Exception {
        // Given
        String userId = "testuser";
        String moduleType = "NC";
        String limit = "5";

        // When & Then
        mockMvc.perform(get("/api/nls/history")
                .param("userId", userId)
                .param("moduleType", moduleType)
                .param("limit", limit))
                .andExpect(status().isOk());

        verify(nlsService, times(1)).getUserHistory(userId, moduleType);
    }

    @Test
    void testGetHistory_MissingUserId() throws Exception {
        // When & Then
        mockMvc.perform(get("/api/nls/history")
                .param("moduleType", "NC"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void testGetHistory_MissingModuleType() throws Exception {
        // When & Then
        mockMvc.perform(get("/api/nls/history")
                .param("userId", "testuser"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void testGetHistory_ServiceException() throws Exception {
        // Given
        when(nlsService.getUserHistory(anyString(), anyString()))
                .thenThrow(new RuntimeException("Database error"));

        // When & Then
        mockMvc.perform(get("/api/nls/history")
                .param("userId", "testuser")
                .param("moduleType", "NC"))
                .andExpect(status().isInternalServerError())
                .andExpect(jsonPath("$.questions").isEmpty());
    }

    @Test
    void testHealthCheck_Success() throws Exception {
        // When & Then
        mockMvc.perform(get("/api/nls/health"))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.status").value("UP"))
                .andExpect(jsonPath("$.service").value("Natural Language Search"))
                .andExpect(jsonPath("$.timestamp").exists());
    }

    @Test
    void testCorsHeaders() throws Exception {
        // When & Then
        mockMvc.perform(options("/api/nls/search")
                .header("Origin", "http://localhost:4200")
                .header("Access-Control-Request-Method", "POST")
                .header("Access-Control-Request-Headers", "Content-Type"))
                .andExpect(status().isOk())
                .andExpect(header().string("Access-Control-Allow-Origin", "*"));
    }

    @Test
    void testSearch_ContentTypeValidation() throws Exception {
        // When & Then
        mockMvc.perform(post("/api/nls/search")
                .content(objectMapper.writeValueAsString(testRequest)))
                .andExpect(status().isUnsupportedMediaType());
    }

    @Test
    void testSearch_LargePayload() throws Exception {
        // Given - Create a very large but valid request
        testRequest.setQuery("A".repeat(500)); // Maximum allowed size

        when(nlsService.processQuery(any(NlsRequest.class))).thenReturn(testResponse);

        // When & Then
        mockMvc.perform(post("/api/nls/search")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testRequest)))
                .andExpected(status().isOk());
    }

    @Test
    void testSearch_SpecialCharacters() throws Exception {
        // Given
        testRequest.setQuery("Find NCs with part # ABC-123 & status = 'NEW'");
        
        when(nlsService.processQuery(any(NlsRequest.class))).thenReturn(testResponse);

        // When & Then
        mockMvc.perform(post("/api/nls/search")
                .contentType(MediaType.APPLICATION_JSON)
                .characterEncoding("UTF-8")
                .content(objectMapper.writeValueAsString(testRequest)))
                .andExpect(status().isOk());
    }

    @Test
    void testSearch_UnicodeCharacters() throws Exception {
        // Given
        testRequest.setQuery("Trouvez les NCs avec priorité élevée créés la semaine dernière");
        
        when(nlsService.processQuery(any(NlsRequest.class))).thenReturn(testResponse);

        // When & Then
        mockMvc.perform(post("/api/nls/search")
                .contentType(MediaType.APPLICATION_JSON)
                .characterEncoding("UTF-8")
                .content(objectMapper.writeValueAsString(testRequest)))
                .andExpect(status().isOk());
    }

    @Test
    void testSearch_ResponseHeaders() throws Exception {
        // Given
        when(nlsService.processQuery(any(NlsRequest.class))).thenReturn(testResponse);

        // When & Then
        mockMvc.perform(post("/api/nls/search")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testRequest)))
                .andExpect(status().isOk())
                .andExpect(header().string("Content-Type", "application/json"))
                .andExpect(header().doesNotExist("X-Powered-By")); // Security header should not be present
    }

    @Test
    void testRateLimiting_MultipleRequests() throws Exception {
        // Given - Simulate multiple rapid requests
        when(nlsService.processQuery(any(NlsRequest.class))).thenReturn(testResponse);

        // When & Then - All requests should succeed (no rate limiting implemented yet)
        for (int i = 0; i < 10; i++) {
            mockMvc.perform(post("/api/nls/search")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(objectMapper.writeValueAsString(testRequest)))
                    .andExpect(status().isOk());
        }

        verify(nlsService, times(10)).processQuery(any(NlsRequest.class));
    }

    // Custom exception for testing
    public static class NlsProcessingException extends RuntimeException {
        public NlsProcessingException(String message, Throwable cause) {
            super(message, cause);
        }
    }
}