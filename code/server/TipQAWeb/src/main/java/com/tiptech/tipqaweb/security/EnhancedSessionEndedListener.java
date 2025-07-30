// LINT_TAG GENERATED_BY_AGENT_7_LOCK_CLEANUP_SERVICE
package com.tiptech.tipqaweb.security;

import com.tiptech.tipqaservices.dto.LoggedInUsersRequestDTO;
import com.tiptech.tipqaservices.service.LoggedInUsersService;
import com.tiptech.tipqaservices.service.UserService;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.service.NotificationService;
import com.tiptech.tipqaservices.service.RecordLockingService;
import com.tiptech.tipqaservices.service.LockCleanupService;
import jakarta.servlet.ServletContext;
import jakarta.servlet.http.HttpSession;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.LogManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.ApplicationListener;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.session.SessionDestroyedEvent;

import java.util.concurrent.TimeUnit;

/**
 * Enhanced session ended listener with improved lock cleanup capabilities
 * Integrates with the LockCleanupService for comprehensive cleanup
 */
public class EnhancedSessionEndedListener implements ApplicationListener<SessionDestroyedEvent> {

    final static Logger logger = LogManager.getLogger(EnhancedSessionEndedListener.class);
    
    @Autowired
    private UserService userService;
    
    @Autowired
    private RecordLockingService recordLockingService;

    @Autowired
    private LockCleanupService lockCleanupService;

    @Autowired
    private ServletContext context;
    
    @Autowired
    private NotificationService notificationService;

    @Autowired
    private LoggedInUsersService loggedInUsersService;
    
    @Autowired
    private HttpSession session;

    @Autowired(required = false)
    private RedisTemplate<String, Object> redisTemplate;
    
    @Override
    public void onApplicationEvent(SessionDestroyedEvent event) {
        for (SecurityContext securityContext : event.getSecurityContexts()) {
            Authentication auth = securityContext.getAuthentication();
            Object principalObj = auth.getPrincipal();
            logger.debug("Auth Principal is: {}", principalObj);
            
            if (principalObj != null && principalObj instanceof TipUser) {
                TipUser user = (TipUser) auth.getPrincipal();
                processSessionEnd(user);
            }
        }
    }

    private void processSessionEnd(TipUser user) {
        UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
        userLoginRequestDTO.setLoginId(user.getUsername());
        userLoginRequestDTO.setBusinessUnit(user.getBusinessUnit());
        
        try {
            logger.info("Processing session end for user: {} sessionId: {}", user.getUsername(), user.getSessionId());

            // Determine if session timed out
            boolean isTimeout = isSessionTimeout();
            
            // Send notifications
            if (isTimeout) {
                notificationService.sendNotificationForSessionOut(user.getUsername(), user.getBusinessUnit());
            }

            // Remove from logged-in users
            LoggedInUsersRequestDTO deleteLoggedInUsersReq = new LoggedInUsersRequestDTO(user.getUsername(), user.getBusinessUnit());
            loggedInUsersService.deleteLoggedInUsers(deleteLoggedInUsersReq, user.getSessionId());
            
            // Enhanced lock cleanup
            performEnhancedLockCleanup(user, isTimeout);
            
            // User logout
            userService.logout(userLoginRequestDTO, user.getRemoteHost(), context.getRealPath(""), 
                             user.getModuleId(), user.isIsRestrictSupplier(), user.getSessionId());
                             
            logger.info("Session cleanup completed for user: {}", user.getUsername());
            
        } catch (Exception e) {
            logger.error("Error during session cleanup for user: {}", user.getUsername(), e);
        } catch (Throwable throwable) {
            logger.error("Critical error during session cleanup for user: {}", user.getUsername(), throwable);
        }
    }

    private void performEnhancedLockCleanup(TipUser user, boolean isTimeout) {
        try {
            // 1. Standard lock cleanup using existing service
            recordLockingService.unLockRecord(0, null, user.getUsername(), user.getBusinessUnit(), user.getSessionId());
            
            // 2. Enhanced cleanup using our new service for any missed locks
            if (lockCleanupService != null) {
                lockCleanupService.performDisasterRecovery(
                    user.getSessionId(), 
                    user.getUsername(), 
                    user.getBusinessUnit(), 
                    isTimeout ? "Session timeout cleanup" : "Session ended cleanup"
                );
            }
            
            // 3. Redis cleanup for session-based lock tracking
            cleanupRedisSessionData(user);
            
        } catch (Exception e) {
            logger.error("Error during enhanced lock cleanup for user: {}", user.getUsername(), e);
        }
    }

    private void cleanupRedisSessionData(TipUser user) {
        if (redisTemplate == null) {
            return;
        }

        try {
            String sessionLockKey = "session_locks_" + user.getSessionId();
            String userSessionKey = "user_session_" + user.getUsername() + "_" + user.getBusinessUnit();
            
            // Remove session-specific lock tracking
            redisTemplate.delete(sessionLockKey);
            redisTemplate.delete(userSessionKey);
            
            // Publish session end event for other services
            publishSessionEndEvent(user);
            
            logger.debug("Redis session cleanup completed for user: {}", user.getUsername());
            
        } catch (Exception e) {
            logger.warn("Error during Redis session cleanup for user: {}", user.getUsername(), e);
        }
    }

    private void publishSessionEndEvent(TipUser user) {
        try {
            if (redisTemplate != null) {
                String channel = "session_events";
                SessionEndEvent event = new SessionEndEvent();
                event.setUsername(user.getUsername());
                event.setBusinessUnit(user.getBusinessUnit());
                event.setSessionId(user.getSessionId());
                event.setTimestamp(System.currentTimeMillis());
                event.setEventType("SESSION_ENDED");
                
                redisTemplate.convertAndSend(channel, event);
                logger.debug("Published session end event for user: {}", user.getUsername());
            }
        } catch (Exception e) {
            logger.warn("Error publishing session end event for user: {}", user.getUsername(), e);
        }
    }

    private boolean isSessionTimeout() {
        try {
            boolean timeout = session.getMaxInactiveInterval() > 0 &&
                    (System.currentTimeMillis() - session.getLastAccessedTime()) >= ((long)session.getMaxInactiveInterval() * 1000L);
            return timeout;
        } catch (Exception e) {
            // When the session is timed out, accessing session properties throws an exception
            // In this case, we assume it's a timeout
            return true;
        }
    }

    /**
     * Inner class for session end events
     */
    public static class SessionEndEvent {
        private String username;
        private String businessUnit;
        private String sessionId;
        private long timestamp;
        private String eventType;

        // Getters and setters
        public String getUsername() { return username; }
        public void setUsername(String username) { this.username = username; }
        
        public String getBusinessUnit() { return businessUnit; }
        public void setBusinessUnit(String businessUnit) { this.businessUnit = businessUnit; }
        
        public String getSessionId() { return sessionId; }
        public void setSessionId(String sessionId) { this.sessionId = sessionId; }
        
        public long getTimestamp() { return timestamp; }
        public void setTimestamp(long timestamp) { this.timestamp = timestamp; }
        
        public String getEventType() { return eventType; }
        public void setEventType(String eventType) { this.eventType = eventType; }
    }
}