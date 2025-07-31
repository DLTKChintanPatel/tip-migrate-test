// LINT_TAG L28A0B2C4D6E8F0A2B4C6D8E0F2A4B6C8D0E2F4A6B8C0D2E4F6A8B0C2D4E6F8A
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqaweb.dto.SessionStatusDTO;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

/**
 * Unit tests for MultiSessionDetectionService
 */
public class MultiSessionDetectionServiceTest {
    
    @Mock
    private RedisSessionSyncService redisSessionSyncService;
    
    @InjectMocks
    private MultiSessionDetectionService multiSessionDetectionService;
    
    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }
    
    @Test
    void testRegisterSession_SingleUser() {
        // Given
        Long recordId = 12345L;
        String moduleCode = "NC";
        String userId = "testuser";
        String sessionId = "session-123";
        String businessUnit = "BU01";
        String browserTabId = "tab-456";
        
        // When
        SessionStatusDTO result = multiSessionDetectionService.registerSession(
            recordId, moduleCode, userId, sessionId, businessUnit, browserTabId);
        
        // Then
        assertNotNull(result);
        assertTrue(result.isSuccess());
        assertEquals("Session registered successfully", result.getMessage());
        assertEquals(1, result.getTotalSessions());
        assertEquals(1, result.getUserSessions());
        assertEquals(0, result.getOtherUserSessions());
        assertFalse(result.hasConflicts());
    }
    
    @Test
    void testRegisterSession_MultipleUsers() {
        // Given - First user registers
        Long recordId = 12345L;
        String moduleCode = "NC";
        String businessUnit = "BU01";
        
        multiSessionDetectionService.registerSession(
            recordId, moduleCode, "user1", "session-1", businessUnit, "tab-1");
        
        // When - Second user registers
        SessionStatusDTO result = multiSessionDetectionService.registerSession(
            recordId, moduleCode, "user2", "session-2", businessUnit, "tab-2");
        
        // Then
        assertNotNull(result);
        assertTrue(result.isSuccess());
        assertEquals(2, result.getTotalSessions());
        assertTrue(result.hasConflicts());
        assertNotNull(result.getMessage());
    }
    
    @Test
    void testCheckForConflicts_NoConflicts() {
        // Given
        Long recordId = 12345L;
        String moduleCode = "NC";
        String userId = "testuser";
        String sessionId = "session-123";
        String businessUnit = "BU01";
        String browserTabId = "tab-456";
        
        // Register single session
        multiSessionDetectionService.registerSession(
            recordId, moduleCode, userId, sessionId, businessUnit, browserTabId);
        
        // When
        SessionStatusDTO result = multiSessionDetectionService.checkForConflicts(
            recordId, moduleCode, userId, sessionId, businessUnit, browserTabId, null);
        
        // Then
        assertNotNull(result);
        assertTrue(result.isSuccess());
        assertFalse(result.hasConflicts());
        assertFalse(result.isRequiresRefresh());
    }
    
    @Test
    void testCheckForConflicts_WithConflicts() {
        // Given - Two different users
        Long recordId = 12345L;
        String moduleCode = "NC";
        String businessUnit = "BU01";
        
        multiSessionDetectionService.registerSession(
            recordId, moduleCode, "user1", "session-1", businessUnit, "tab-1");
        multiSessionDetectionService.registerSession(
            recordId, moduleCode, "user2", "session-2", businessUnit, "tab-2");
        
        // When - user1 checks for conflicts
        SessionStatusDTO result = multiSessionDetectionService.checkForConflicts(
            recordId, moduleCode, "user1", "session-1", businessUnit, "tab-1", null);
        
        // Then
        assertNotNull(result);
        assertFalse(result.isSuccess());
        assertTrue(result.hasConflicts());
        assertTrue(result.isRequiresRefresh());
        assertNotNull(result.getConflictDetails());
    }
    
    @Test
    void testUnregisterSession() {
        // Given
        Long recordId = 12345L;
        String moduleCode = "NC";
        String userId = "testuser";
        String sessionId = "session-123";
        String businessUnit = "BU01";
        String browserTabId = "tab-456";
        
        // Register session first
        multiSessionDetectionService.registerSession(
            recordId, moduleCode, userId, sessionId, businessUnit, browserTabId);
        
        // When
        SessionStatusDTO result = multiSessionDetectionService.unregisterSession(
            recordId, moduleCode, userId, sessionId, businessUnit, browserTabId);
        
        // Then
        assertNotNull(result);
        assertTrue(result.isSuccess());
        assertEquals("Session unregistered successfully", result.getMessage());
        
        // Verify session is removed
        SessionStatusDTO activeResult = multiSessionDetectionService.getActiveSessions(
            recordId, moduleCode, businessUnit);
        assertEquals(0, activeResult.getTotalSessions());
    }
    
    @Test
    void testGetActiveSessions() {
        // Given - Multiple sessions
        Long recordId = 12345L;
        String moduleCode = "NC";
        String businessUnit = "BU01";
        
        multiSessionDetectionService.registerSession(
            recordId, moduleCode, "user1", "session-1", businessUnit, "tab-1");
        multiSessionDetectionService.registerSession(
            recordId, moduleCode, "user2", "session-2", businessUnit, "tab-2");
        
        // When
        SessionStatusDTO result = multiSessionDetectionService.getActiveSessions(
            recordId, moduleCode, businessUnit);
        
        // Then
        assertNotNull(result);
        assertTrue(result.isSuccess());
        assertEquals(2, result.getTotalSessions());
        assertNotNull(result.getActiveSessions());
        assertEquals(2, result.getActiveSessions().size());
        assertTrue(result.hasConflicts());
    }
    
    @Test
    void testCreateSessionTopic() {
        // When
        String topic = multiSessionDetectionService.createSessionTopic("NC", 12345L, "BU01");
        
        // Then
        assertEquals("multi-session-NC-12345-BU01", topic);
    }
    
    @Test
    void testUpdateSessionActivity() {
        // Given
        Long recordId = 12345L;
        String moduleCode = "NC";
        String userId = "testuser";
        String sessionId = "session-123";
        String businessUnit = "BU01";
        String browserTabId = "tab-456";
        
        // Register session first
        multiSessionDetectionService.registerSession(
            recordId, moduleCode, userId, sessionId, businessUnit, browserTabId);
        
        // When
        SessionStatusDTO result = multiSessionDetectionService.updateSessionActivity(
            recordId, moduleCode, userId, sessionId, businessUnit, browserTabId);
        
        // Then
        assertNotNull(result);
        assertTrue(result.isSuccess());
        assertEquals("Session activity updated", result.getMessage());
    }
}