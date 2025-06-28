package com.tip.exception;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class AiServiceExceptionTest {
    
    @Test
    void testBasicConstructor() {
        AiServiceException exception = new AiServiceException("Test message");
        
        assertEquals("Test message", exception.getMessage());
        assertNull(exception.getErrorCode());
        assertNull(exception.getHttpStatus());
        assertFalse(exception.isRetryable());
        assertFalse(exception.isRateLimited());
        assertFalse(exception.isAuthError());
    }
    
    @Test
    void testConstructorWithCause() {
        RuntimeException cause = new RuntimeException("Cause");
        AiServiceException exception = new AiServiceException("Test message", cause);
        
        assertEquals("Test message", exception.getMessage());
        assertEquals(cause, exception.getCause());
    }
    
    @Test
    void testConstructorWithErrorCode() {
        AiServiceException exception = new AiServiceException("Test message", "TEST_ERROR");
        
        assertEquals("Test message", exception.getMessage());
        assertEquals("TEST_ERROR", exception.getErrorCode());
        assertNull(exception.getHttpStatus());
    }
    
    @Test
    void testConstructorWithHttpStatus() {
        AiServiceException exception = new AiServiceException("Test message", "CLIENT_ERROR", 400);
        
        assertEquals("Test message", exception.getMessage());
        assertEquals("CLIENT_ERROR", exception.getErrorCode());
        assertEquals(400, exception.getHttpStatus());
        assertFalse(exception.isRetryable());
    }
    
    @Test
    void testRetryableErrors() {
        // Server errors (5xx)
        AiServiceException serverError = new AiServiceException("Server error", "SERVER_ERROR", 500);
        assertTrue(serverError.isRetryable());
        
        // Request timeout
        AiServiceException timeoutError = new AiServiceException("Timeout", "TIMEOUT", 408);
        assertTrue(timeoutError.isRetryable());
        
        // Rate limited
        AiServiceException rateLimitError = new AiServiceException("Rate limited", "RATE_LIMITED", 429);
        assertTrue(rateLimitError.isRetryable());
        assertTrue(rateLimitError.isRateLimited());
        
        // Client errors (4xx except timeout and rate limit)
        AiServiceException clientError = new AiServiceException("Bad request", "CLIENT_ERROR", 400);
        assertFalse(clientError.isRetryable());
    }
    
    @Test
    void testAuthErrors() {
        AiServiceException unauthorizedError = new AiServiceException("Unauthorized", "AUTH_ERROR", 401);
        assertTrue(unauthorizedError.isAuthError());
        assertFalse(unauthorizedError.isRetryable());
        
        AiServiceException forbiddenError = new AiServiceException("Forbidden", "AUTH_ERROR", 403);
        assertTrue(forbiddenError.isAuthError());
        assertFalse(forbiddenError.isRetryable());
        
        AiServiceException otherError = new AiServiceException("Other error", "OTHER_ERROR", 400);
        assertFalse(otherError.isAuthError());
    }
    
    @Test
    void testRateLimitedErrors() {
        AiServiceException rateLimitError = new AiServiceException("Rate limited", "RATE_LIMITED", 429);
        assertTrue(rateLimitError.isRateLimited());
        assertTrue(rateLimitError.isRetryable());
        
        AiServiceException otherError = new AiServiceException("Other error", "OTHER_ERROR", 400);
        assertFalse(otherError.isRateLimited());
    }
    
    @Test
    void testNullHttpStatus() {
        AiServiceException exception = new AiServiceException("Test message", "ERROR_CODE", null);
        
        assertFalse(exception.isRetryable());
        assertFalse(exception.isRateLimited());
        assertFalse(exception.isAuthError());
    }
}