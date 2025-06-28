package com.tip.service.exception;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Unit tests for custom exception classes
 * Tests the enhanced exception handling for NLS functionality
 * 
 * @author Agent 4 - AI Integration Agent
 * @version 1.0
 * @since 2025-06-28
 */
public class ExceptionClassesTest {

    @Test
    void testNlsProcessingExceptionBasicConstructors() {
        // Test basic constructor
        NlsProcessingException exception1 = new NlsProcessingException("Test message");
        assertEquals("Test message", exception1.getMessage());
        assertEquals("NLS_PROCESSING_ERROR", exception1.getErrorCode());
        assertNull(exception1.getCause());

        // Test constructor with cause
        RuntimeException cause = new RuntimeException("Root cause");
        NlsProcessingException exception2 = new NlsProcessingException("Test message", cause);
        assertEquals("Test message", exception2.getMessage());
        assertEquals("NLS_PROCESSING_ERROR", exception2.getErrorCode());
        assertEquals(cause, exception2.getCause());
    }

    @Test
    void testNlsProcessingExceptionWithErrorCode() {
        // Test constructor with custom error code
        NlsProcessingException exception = new NlsProcessingException("Test message", "CUSTOM_ERROR");
        assertEquals("Test message", exception.getMessage());
        assertEquals("CUSTOM_ERROR", exception.getErrorCode());

        // Test constructor with null error code (should default)
        NlsProcessingException exception2 = new NlsProcessingException("Test message", (String) null);
        assertEquals("NLS_PROCESSING_ERROR", exception2.getErrorCode());
    }

    @Test
    void testNlsProcessingExceptionFactoryMethods() {
        // Test module configuration error
        NlsProcessingException moduleError = NlsProcessingException.moduleConfigurationError("NC", "Config missing");
        assertTrue(moduleError.getMessage().contains("NC"));
        assertTrue(moduleError.getMessage().contains("Config missing"));
        assertEquals("MODULE_CONFIG_ERROR", moduleError.getErrorCode());

        // Test validation error
        NlsProcessingException validationError = NlsProcessingException.validationError("Invalid input");
        assertEquals("Invalid input", validationError.getMessage());
        assertEquals("VALIDATION_ERROR", validationError.getErrorCode());

        // Test cache error
        RuntimeException cause = new RuntimeException("Cache failed");
        NlsProcessingException cacheError = NlsProcessingException.cacheError("Cache operation failed", cause);
        assertEquals("Cache operation failed", cacheError.getMessage());
        assertEquals("CACHE_ERROR", cacheError.getErrorCode());
        assertEquals(cause, cacheError.getCause());

        // Test history error
        NlsProcessingException historyError = NlsProcessingException.historyError("History save failed", cause);
        assertEquals("History save failed", historyError.getMessage());
        assertEquals("HISTORY_ERROR", historyError.getErrorCode());
        assertEquals(cause, historyError.getCause());

        // Test security error
        NlsProcessingException securityError = NlsProcessingException.securityError("Access denied");
        assertEquals("Access denied", securityError.getMessage());
        assertEquals("SECURITY_ERROR", securityError.getErrorCode());
    }

    @Test
    void testNlsProcessingExceptionToString() {
        NlsProcessingException exception = new NlsProcessingException("Test message", "TEST_ERROR");
        String toString = exception.toString();
        
        assertTrue(toString.contains("NlsProcessingException"));
        assertTrue(toString.contains("TEST_ERROR"));
        assertTrue(toString.contains("Test message"));
    }

    @Test
    void testAiServiceExceptionBasicConstructors() {
        // Test basic constructor
        AiServiceException exception1 = new AiServiceException("AI failed");
        assertEquals("AI failed", exception1.getMessage());
        assertEquals("AI_SERVICE_ERROR", exception1.getErrorCode());
        assertNull(exception1.getHttpStatusCode());
        assertFalse(exception1.isRetryable());

        // Test constructor with cause
        RuntimeException cause = new RuntimeException("Network error");
        AiServiceException exception2 = new AiServiceException("AI failed", cause);
        assertEquals("AI failed", exception2.getMessage());
        assertEquals("AI_SERVICE_ERROR", exception2.getErrorCode());
        assertEquals(cause, exception2.getCause());
        // Should detect network-related error and mark as retryable
        assertTrue(exception2.isRetryable());
    }

    @Test
    void testAiServiceExceptionFullConstructor() {
        RuntimeException cause = new RuntimeException("Test cause");
        AiServiceException exception = new AiServiceException(
            "Custom message", cause, "CUSTOM_ERROR", 500, true);
        
        assertEquals("Custom message", exception.getMessage());
        assertEquals("CUSTOM_ERROR", exception.getErrorCode());
        assertEquals(Integer.valueOf(500), exception.getHttpStatusCode());
        assertTrue(exception.isRetryable());
        assertEquals(cause, exception.getCause());
    }

    @Test
    void testAiServiceExceptionFactoryMethods() {
        // Test connection error
        RuntimeException cause = new RuntimeException("Connection failed");
        AiServiceException connectionError = AiServiceException.connectionError("Connection lost", cause);
        assertEquals("CONNECTION_ERROR", connectionError.getErrorCode());
        assertTrue(connectionError.isRetryable());
        assertNull(connectionError.getHttpStatusCode());

        // Test timeout error
        AiServiceException timeoutError = AiServiceException.timeoutError("Request timeout", cause);
        assertEquals("TIMEOUT_ERROR", timeoutError.getErrorCode());
        assertTrue(timeoutError.isRetryable());

        // Test client error (non-retryable)
        AiServiceException clientError = AiServiceException.clientError("Bad request", 400, "Invalid JSON");
        assertEquals("CLIENT_ERROR", clientError.getErrorCode());
        assertFalse(clientError.isRetryable());
        assertEquals(Integer.valueOf(400), clientError.getHttpStatusCode());
        assertTrue(clientError.getMessage().contains("Invalid JSON"));

        // Test rate limit error (retryable)
        AiServiceException rateLimitError = AiServiceException.clientError("Rate limited", 429, "Too many requests");
        assertEquals("CLIENT_ERROR", rateLimitError.getErrorCode());
        assertTrue(rateLimitError.isRetryable());
        assertEquals(Integer.valueOf(429), rateLimitError.getHttpStatusCode());

        // Test server error (retryable)
        AiServiceException serverError = AiServiceException.serverError("Internal error", 500, "Server overloaded");
        assertEquals("SERVER_ERROR", serverError.getErrorCode());
        assertTrue(serverError.isRetryable());
        assertEquals(Integer.valueOf(500), serverError.getHttpStatusCode());

        // Test response parsing error
        AiServiceException parseError = AiServiceException.responseParsingError(
            "Parse failed", cause, "{\"invalid\": json}");
        assertEquals("RESPONSE_PARSING_ERROR", parseError.getErrorCode());
        assertFalse(parseError.isRetryable());
        assertTrue(parseError.getMessage().contains("{\"invalid\": json}"));

        // Test configuration error
        AiServiceException configError = AiServiceException.configurationError("Missing API key");
        assertEquals("CONFIGURATION_ERROR", configError.getErrorCode());
        assertFalse(configError.isRetryable());

        // Test authentication error
        AiServiceException authError = AiServiceException.authenticationError("Invalid credentials");
        assertEquals("AUTHENTICATION_ERROR", authError.getErrorCode());
        assertFalse(authError.isRetryable());
        assertEquals(Integer.valueOf(401), authError.getHttpStatusCode());

        // Test quota exceeded error
        AiServiceException quotaError = AiServiceException.quotaExceededError("Quota exceeded");
        assertEquals("QUOTA_EXCEEDED_ERROR", quotaError.getErrorCode());
        assertTrue(quotaError.isRetryable());
        assertEquals(Integer.valueOf(429), quotaError.getHttpStatusCode());
    }

    @Test
    void testAiServiceExceptionRetryabilityDetection() {
        // Test various types of exceptions for retryability
        
        // Network exceptions should be retryable
        RuntimeException timeoutException = new RuntimeException("Read timeout");
        AiServiceException timeoutError = new AiServiceException("Failed", timeoutException);
        assertTrue(timeoutError.isRetryable());

        RuntimeException connectionException = new RuntimeException("Connection refused");
        AiServiceException connectionError = new AiServiceException("Failed", connectionException);
        assertTrue(connectionError.isRetryable());

        RuntimeException socketException = new RuntimeException("Socket closed");
        AiServiceException socketError = new AiServiceException("Failed", socketException);
        assertTrue(socketError.isRetryable());

        // Non-network exceptions should not be retryable
        RuntimeException parseException = new RuntimeException("Parse error");
        AiServiceException parseError = new AiServiceException("Failed", parseException);
        assertFalse(parseError.isRetryable());

        // Null cause should not be retryable
        AiServiceException nullCauseError = new AiServiceException("Failed", (Throwable) null);
        assertFalse(nullCauseError.isRetryable());
    }

    @Test
    void testAiServiceExceptionToString() {
        AiServiceException exception = new AiServiceException(
            "Test message", null, "TEST_ERROR", 500, true);
        String toString = exception.toString();
        
        assertTrue(toString.contains("AiServiceException"));
        assertTrue(toString.contains("TEST_ERROR"));
        assertTrue(toString.contains("500"));
        assertTrue(toString.contains("true"));
        assertTrue(toString.contains("Test message"));
    }

    @Test
    void testAiServiceExceptionResponseBodyTruncation() {
        // Test that long response bodies are truncated in parsing errors
        String longResponse = "x".repeat(1000); // 1000 character string
        AiServiceException parseError = AiServiceException.responseParsingError(
            "Parse failed", null, longResponse);
        
        // Message should contain truncated response (max 500 chars + "...")
        assertTrue(parseError.getMessage().contains("..."));
        assertTrue(parseError.getMessage().length() < longResponse.length() + 100); // Much shorter than original
    }

    @Test
    void testExceptionInheritance() {
        // Test that exceptions extend proper base classes
        NlsProcessingException nlsException = new NlsProcessingException("test");
        assertTrue(nlsException instanceof RuntimeException);

        AiServiceException aiException = new AiServiceException("test");
        assertTrue(aiException instanceof RuntimeException);
    }
}