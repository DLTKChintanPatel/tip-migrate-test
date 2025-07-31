// LINT_TAG A10B2C4D6E8F0A2B4C6D8E0F2A4B6C8D0E2F4A6B8C0D2E4F6A8B0C2D4E6F8A0B
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaweb.dto.SessionInfoDTO;
import com.tiptech.tipqaweb.dto.SessionStatusDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

/**
 * Service for handling multi-session detection and conflict management
 */
@Service(value = "MultiSessionDetectionService")
public class MultiSessionDetectionService {
    
    final static Logger logger = LogManager.getLogger(MultiSessionDetectionService.class);
    
    // In-memory storage for active sessions - in production, this should be Redis or database
    private final Map<String, Map<String, SessionInfoDTO>> activeSessions = new ConcurrentHashMap<>();
    
    // Session timeout in minutes
    private static final long SESSION_TIMEOUT_MINUTES = 30;
    
    @Autowired
    private RedisSessionSyncService redisSessionSyncService;
    
    /**
     * Register a new session for a record
     */
    public SessionStatusDTO registerSession(Long recordId, String moduleCode, String userId, 
                                           String sessionId, String businessUnit, String browserTabId) {
        SessionStatusDTO response = new SessionStatusDTO();
        
        try {
            String recordKey = createRecordKey(moduleCode, recordId, businessUnit);
            
            // Clean up expired sessions first
            cleanupExpiredSessions(recordKey);
            
            // Create session info
            SessionInfoDTO sessionInfo = new SessionInfoDTO(sessionId, userId, getUserName(userId), browserTabId);
            sessionInfo.setStartTime(LocalDateTime.now());
            sessionInfo.setLastActivity(LocalDateTime.now());
            
            // Add to active sessions
            activeSessions.computeIfAbsent(recordKey, k -> new ConcurrentHashMap<>())
                          .put(createSessionKey(sessionId, browserTabId), sessionInfo);
            
            // Sync with Redis for cross-server communication
            redisSessionSyncService.publishSessionEvent("REGISTER", recordKey, sessionInfo);
            
            // Check for conflicts
            Map<String, SessionInfoDTO> recordSessions = activeSessions.get(recordKey);
            if (recordSessions != null && recordSessions.size() > 1) {
                response.setMessage("Multiple sessions detected for this record");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
                
                // Count different users
                Set<String> uniqueUsers = recordSessions.values().stream()
                    .map(SessionInfoDTO::getUserId)
                    .collect(Collectors.toSet());
                
                if (uniqueUsers.size() > 1) {
                    response.setHasConflicts(true);
                    response.setRecommendedAction("Be aware that other users are also working on this record");
                }
            } else {
                response.setMessage("Session registered successfully");
            }
            
            updateSessionCounts(response, recordSessions, userId);
            
        } catch (Exception e) {
            logger.error("Error registering session: " + e.getMessage(), e);
            response.setSuccess(false);
            response.setMessage("Failed to register session: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    /**
     * Update session activity (heartbeat)
     */
    public SessionStatusDTO updateSessionActivity(Long recordId, String moduleCode, String userId, 
                                                 String sessionId, String businessUnit, String browserTabId) {
        SessionStatusDTO response = new SessionStatusDTO();
        
        try {
            String recordKey = createRecordKey(moduleCode, recordId, businessUnit);
            String sessionKey = createSessionKey(sessionId, browserTabId);
            
            Map<String, SessionInfoDTO> recordSessions = activeSessions.get(recordKey);
            if (recordSessions != null) {
                SessionInfoDTO sessionInfo = recordSessions.get(sessionKey);
                if (sessionInfo != null) {
                    sessionInfo.setLastActivity(LocalDateTime.now());
                    
                    // Sync with Redis
                    redisSessionSyncService.publishSessionEvent("UPDATE", recordKey, sessionInfo);
                    
                    response.setMessage("Session activity updated");
                } else {
                    // Session not found, might have expired - re-register
                    return registerSession(recordId, moduleCode, userId, sessionId, businessUnit, browserTabId);
                }
            } else {
                // No sessions for this record - register new one
                return registerSession(recordId, moduleCode, userId, sessionId, businessUnit, browserTabId);
            }
            
            updateSessionCounts(response, recordSessions, userId);
            
        } catch (Exception e) {
            logger.error("Error updating session activity: " + e.getMessage(), e);
            response.setSuccess(false);
            response.setMessage("Failed to update session activity: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    /**
     * Unregister a session
     */
    public SessionStatusDTO unregisterSession(Long recordId, String moduleCode, String userId, 
                                             String sessionId, String businessUnit, String browserTabId) {
        SessionStatusDTO response = new SessionStatusDTO();
        
        try {
            String recordKey = createRecordKey(moduleCode, recordId, businessUnit);
            String sessionKey = createSessionKey(sessionId, browserTabId);
            
            Map<String, SessionInfoDTO> recordSessions = activeSessions.get(recordKey);
            if (recordSessions != null) {
                SessionInfoDTO removedSession = recordSessions.remove(sessionKey);
                if (removedSession != null) {
                    // Sync with Redis
                    redisSessionSyncService.publishSessionEvent("UNREGISTER", recordKey, removedSession);
                    
                    // Remove the record entry if no more sessions
                    if (recordSessions.isEmpty()) {
                        activeSessions.remove(recordKey);
                    }
                    
                    response.setMessage("Session unregistered successfully");
                } else {
                    response.setMessage("Session was not found (may have already expired)");
                }
            } else {
                response.setMessage("No active sessions found for this record");
            }
            
            updateSessionCounts(response, recordSessions, userId);
            
        } catch (Exception e) {
            logger.error("Error unregistering session: " + e.getMessage(), e);
            response.setSuccess(false);
            response.setMessage("Failed to unregister session: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    /**
     * Check for conflicts before saving
     */
    public SessionStatusDTO checkForConflicts(Long recordId, String moduleCode, String userId, 
                                             String sessionId, String businessUnit, String browserTabId, 
                                             LocalDateTime lastModifiedTime) {
        SessionStatusDTO response = new SessionStatusDTO();
        
        try {
            String recordKey = createRecordKey(moduleCode, recordId, businessUnit);
            
            // Clean up expired sessions first
            cleanupExpiredSessions(recordKey);
            
            Map<String, SessionInfoDTO> recordSessions = activeSessions.get(recordKey);
            if (recordSessions == null || recordSessions.isEmpty()) {
                response.setMessage("No conflicts detected - you are the only active user");
                updateSessionCounts(response, recordSessions, userId);
                return response;
            }
            
            // Check for multiple users
            Set<String> uniqueUsers = recordSessions.values().stream()
                .map(SessionInfoDTO::getUserId)
                .collect(Collectors.toSet());
            
            if (uniqueUsers.size() > 1) {
                response.setHasConflicts(true);
                response.setRequiresRefresh(true);
                response.setSuccess(false);
                response.setMessage("Conflict detected: Other users are working on this record");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
                response.setRecommendedAction("Please refresh your screen to see the latest changes before saving");
                
                // Create conflict details
                Map<String, Object> conflictDetails = new HashMap<>();
                conflictDetails.put("conflictType", "MULTI_USER_EDIT");
                conflictDetails.put("totalUsers", uniqueUsers.size());
                conflictDetails.put("otherUsers", uniqueUsers.stream()
                    .filter(u -> !u.equals(userId))
                    .collect(Collectors.toList()));
                
                // Get other active sessions
                List<SessionInfoDTO> otherSessions = recordSessions.values().stream()
                    .filter(s -> !s.getUserId().equals(userId))
                    .collect(Collectors.toList());
                conflictDetails.put("otherSessions", otherSessions);
                
                response.setConflictDetails(conflictDetails);
            } else {
                // Same user, multiple tabs/sessions
                if (recordSessions.size() > 1) {
                    response.setMessage("Multiple browser tabs detected for the same user");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                    response.setRecommendedAction("Ensure you are saving from the correct tab");
                } else {
                    response.setMessage("No conflicts detected");
                }
            }
            
            updateSessionCounts(response, recordSessions, userId);
            
        } catch (Exception e) {
            logger.error("Error checking for conflicts: " + e.getMessage(), e);
            response.setSuccess(false);
            response.setMessage("Failed to check for conflicts: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    /**
     * Get active sessions for a record
     */
    public SessionStatusDTO getActiveSessions(Long recordId, String moduleCode, String businessUnit) {
        SessionStatusDTO response = new SessionStatusDTO();
        
        try {
            String recordKey = createRecordKey(moduleCode, recordId, businessUnit);
            
            // Clean up expired sessions first
            cleanupExpiredSessions(recordKey);
            
            Map<String, SessionInfoDTO> recordSessions = activeSessions.get(recordKey);
            if (recordSessions != null && !recordSessions.isEmpty()) {
                List<SessionInfoDTO> activeSessionsList = new ArrayList<>(recordSessions.values());
                response.setActiveSessions(activeSessionsList);
                response.setMessage("Found " + activeSessionsList.size() + " active session(s)");
                
                // Count unique users
                Set<String> uniqueUsers = activeSessionsList.stream()
                    .map(SessionInfoDTO::getUserId)
                    .collect(Collectors.toSet());
                
                if (uniqueUsers.size() > 1) {
                    response.setHasConflicts(true);
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
                }
            } else {
                response.setActiveSessions(new ArrayList<>());
                response.setMessage("No active sessions found");
            }
            
            updateSessionCounts(response, recordSessions, null);
            
        } catch (Exception e) {
            logger.error("Error getting active sessions: " + e.getMessage(), e);
            response.setSuccess(false);
            response.setMessage("Failed to get active sessions: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    /**
     * Create session topic for WebSocket notifications
     */
    public String createSessionTopic(String moduleCode, Long recordId, String businessUnit) {
        return "multi-session-" + moduleCode + "-" + recordId + "-" + businessUnit;
    }
    
    /**
     * Clean up expired sessions for a record
     */
    private void cleanupExpiredSessions(String recordKey) {
        Map<String, SessionInfoDTO> recordSessions = activeSessions.get(recordKey);
        if (recordSessions == null) return;
        
        LocalDateTime cutoffTime = LocalDateTime.now().minus(SESSION_TIMEOUT_MINUTES, ChronoUnit.MINUTES);
        
        recordSessions.entrySet().removeIf(entry -> {
            SessionInfoDTO session = entry.getValue();
            boolean expired = session.getLastActivity().isBefore(cutoffTime);
            if (expired) {
                logger.info("Removing expired session: " + entry.getKey());
                // Notify Redis about session expiration
                redisSessionSyncService.publishSessionEvent("EXPIRED", recordKey, session);
            }
            return expired;
        });
        
        // Remove the record entry if no more sessions
        if (recordSessions.isEmpty()) {
            activeSessions.remove(recordKey);
        }
    }
    
    /**
     * Update session counts in response
     */
    private void updateSessionCounts(SessionStatusDTO response, Map<String, SessionInfoDTO> recordSessions, String currentUserId) {
        if (recordSessions == null) {
            response.setTotalSessions(0);
            response.setUserSessions(0);
            response.setOtherUserSessions(0);
            return;
        }
        
        response.setTotalSessions(recordSessions.size());
        
        if (currentUserId != null) {
            long userSessions = recordSessions.values().stream()
                .filter(s -> s.getUserId().equals(currentUserId))
                .count();
            response.setUserSessions((int) userSessions);
            response.setOtherUserSessions(recordSessions.size() - (int) userSessions);
        }
    }
    
    /**
     * Create record key for session storage
     */
    private String createRecordKey(String moduleCode, Long recordId, String businessUnit) {
        return moduleCode + ":" + recordId + ":" + businessUnit;
    }
    
    /**
     * Create session key for unique identification
     */
    private String createSessionKey(String sessionId, String browserTabId) {
        return sessionId + ":" + (browserTabId != null ? browserTabId : "default");
    }
    
    /**
     * Get user name - in production, this should query the user service
     */
    private String getUserName(String userId) {
        // TODO: Implement actual user lookup
        return userId; // Placeholder - should return actual user name
    }
    
    /**
     * Handle session events from Redis (for cross-server synchronization)
     */
    public void handleRedisSessionEvent(String eventType, String recordKey, SessionInfoDTO sessionInfo) {
        try {
            switch (eventType) {
                case "REGISTER":
                    activeSessions.computeIfAbsent(recordKey, k -> new ConcurrentHashMap<>())
                                  .put(createSessionKey(sessionInfo.getSessionId(), sessionInfo.getBrowserTabId()), sessionInfo);
                    break;
                case "UPDATE":
                    Map<String, SessionInfoDTO> recordSessions = activeSessions.get(recordKey);
                    if (recordSessions != null) {
                        String sessionKey = createSessionKey(sessionInfo.getSessionId(), sessionInfo.getBrowserTabId());
                        recordSessions.put(sessionKey, sessionInfo);
                    }
                    break;
                case "UNREGISTER":
                case "EXPIRED":
                    recordSessions = activeSessions.get(recordKey);
                    if (recordSessions != null) {
                        String sessionKey = createSessionKey(sessionInfo.getSessionId(), sessionInfo.getBrowserTabId());
                        recordSessions.remove(sessionKey);
                        if (recordSessions.isEmpty()) {
                            activeSessions.remove(recordKey);
                        }
                    }
                    break;
            }
        } catch (Exception e) {
            logger.error("Error handling Redis session event: " + e.getMessage(), e);
        }
    }
}