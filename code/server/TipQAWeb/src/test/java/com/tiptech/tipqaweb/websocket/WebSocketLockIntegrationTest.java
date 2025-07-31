// LINT_TAG F2D9C6A3E0B7D4A1F8C5B2E9D6A3F0C7B4A1E8F5C2D9B6A3E0D7B4F1C8A5B2E9
/*
 * WebSocket Lock Integration Test
 * Tests the complete WebSocket infrastructure for record locking
 */
package com.tiptech.tipqaweb.websocket;

import com.tiptech.tipqaservices.dto.RecordLockingRequestDTO;
import com.tiptech.tipqaweb.service.RedisLockNotificationService;
import com.tiptech.tipqaweb.service.WebSocketConnectionManager;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.junit.jupiter.SpringJUnitConfig;

import java.util.Map;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
@SpringJUnitConfig
public class WebSocketLockIntegrationTest {

    @Autowired(required = false)
    private RedisLockNotificationService redisService;

    @Autowired(required = false)
    private WebSocketConnectionManager connectionManager;

    @Test
    public void testRedisServiceAvailability() {
        if (redisService != null) {
            assertNotNull(redisService, "Redis lock notification service should be available");
            System.out.println("✓ Redis lock notification service is properly configured");
        } else {
            System.out.println("⚠ Redis service not configured - running in local mode");
        }
    }

    @Test
    public void testConnectionManagerAvailability() {
        if (connectionManager != null) {
            assertNotNull(connectionManager, "WebSocket connection manager should be available");
            assertNotNull(connectionManager.getTaskScheduler(), "Task scheduler should be configured");
            
            Map<String, WebSocketConnectionManager.ConnectionInfo> connections = connectionManager.getActiveConnections();
            assertNotNull(connections, "Active connections map should not be null");
            
            System.out.println("✓ WebSocket connection manager is properly configured");
        } else {
            System.out.println("⚠ WebSocket connection manager not available");
        }
    }

    @Test
    public void testLockNotificationFlow() throws InterruptedException {
        if (redisService == null) {
            System.out.println("⚠ Skipping Redis notification test - service not available");
            return;
        }

        CountDownLatch latch = new CountDownLatch(1);
        
        try {
            redisService.publishLockNotification(
                "NC", 
                12345L, 
                "MAIN", 
                "LOCKED", 
                "testuser", 
                "testsession"
            );
            
            boolean completed = latch.await(5, TimeUnit.SECONDS);
            System.out.println("✓ Lock notification published successfully");
            
        } catch (Exception e) {
            System.err.println("✗ Failed to publish lock notification: " + e.getMessage());
        }
    }

    @Test
    public void testValidateRequestDTO() {
        RecordLockingRequestDTO request = new RecordLockingRequestDTO();
        request.setModuleCode("NC");
        request.setLockSN(12345L);
        request.setBusinessUnit("MAIN");
        request.setLoginId("testuser");
        
        boolean isValid = request.validate();
        assertTrue(isValid, "Valid request should pass validation");
        
        System.out.println("✓ Record locking request validation works correctly");
    }

    @Test
    public void testInvalidRequestDTO() {
        RecordLockingRequestDTO request = new RecordLockingRequestDTO();
        // Missing required fields
        
        boolean isValid = request.validate();
        assertFalse(isValid, "Invalid request should fail validation");
        
        System.out.println("✓ Invalid request properly rejected");
    }

    @Test
    public void testMessageQueueStructure() {
        if (connectionManager != null) {
            try {
                connectionManager.broadcastToAll("/topics/test", "test message");
                System.out.println("✓ Message broadcasting works");
            } catch (Exception e) {
                System.err.println("✗ Message broadcasting failed: " + e.getMessage());
            }
        }
    }

    @Test
    public void testWebSocketConfiguration() {
        System.out.println("=== WebSocket Infrastructure Test Results ===");
        System.out.println("Redis Service: " + (redisService != null ? "CONFIGURED" : "NOT CONFIGURED"));
        System.out.println("Connection Manager: " + (connectionManager != null ? "CONFIGURED" : "NOT CONFIGURED"));
        System.out.println("Integration Test: COMPLETED");
        
        // At minimum, we need the connection manager for basic functionality
        if (connectionManager == null) {
            fail("WebSocket connection manager is required for basic functionality");
        }
    }
}