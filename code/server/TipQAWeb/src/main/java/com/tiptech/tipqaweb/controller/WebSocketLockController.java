// LINT_TAG D2F8B5C9E6A3F0D7B4E1C8F5A2D9E6B3F0C7A4E1D8B5F2C9E6A3F0D7B4E1C8F5
/*
 * WebSocket Lock Controller
 * Handles real-time lock notifications and client interactions
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.RecordLockingRequestDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.service.RecordLockingService;
import com.tiptech.tipqaweb.service.RedisLockNotificationService;
import com.tiptech.tipqaweb.service.WebSocketConnectionManager;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.messaging.simp.SimpMessageHeaderAccessor;
import org.springframework.messaging.simp.annotation.SubscribeMapping;
import org.springframework.stereotype.Controller;

import jakarta.servlet.http.HttpSession;
import java.security.Principal;
import java.util.HashMap;
import java.util.Map;

@Controller
public class WebSocketLockController {

    private static final Logger logger = LogManager.getLogger(WebSocketLockController.class);

    @Autowired
    private RecordLockingService recordLockingService;

    @Autowired
    private RedisLockNotificationService redisService;

    @Autowired
    private WebSocketConnectionManager connectionManager;

    @Autowired
    private HttpSession httpSession;

    @MessageMapping("/lock.acquire")
    @SendTo("/topics/lock.response")
    public Map<String, Object> acquireLock(@Payload RecordLockingRequestDTO request, 
                                          SimpMessageHeaderAccessor headerAccessor) {
        
        Map<String, Object> response = new HashMap<>();
        
        try {
            String userId = getUserId(headerAccessor);
            String sessionId = headerAccessor.getSessionId();
            
            if (userId == null) {
                response.put("success", false);
                response.put("message", "User not authenticated");
                return response;
            }

            if (!hasAccess(userId)) {
                response.put("success", false);
                response.put("message", "Unauthorized access");
                return response;
            }

            request.setLoginId(userId);
            RecordLockingResponseDTO lockResponse = recordLockingService.lockRecord(
                request.getLockSN(), 
                request.getModuleCode(), 
                userId, 
                request.getBusinessUnit(), 
                false
            );

            response.put("success", lockResponse.isSuccess());
            response.put("message", lockResponse.getMessage());
            response.put("lockStatus", lockResponse.getLockStatus());
            response.put("moduleCode", request.getModuleCode());
            response.put("lockSN", request.getLockSN());
            response.put("businessUnit", request.getBusinessUnit());

            if (lockResponse.isSuccess()) {
                redisService.publishLockNotification(
                    request.getModuleCode(),
                    request.getLockSN(),
                    request.getBusinessUnit(),
                    lockResponse.getLockStatus(),
                    userId,
                    sessionId
                );
            }

        } catch (Exception e) {
            logger.error("Failed to acquire lock", e);
            response.put("success", false);
            response.put("message", "Failed to acquire lock: " + e.getMessage());
        }

        return response;
    }

    @MessageMapping("/lock.release")
    @SendTo("/topics/lock.response")
    public Map<String, Object> releaseLock(@Payload RecordLockingRequestDTO request, 
                                          SimpMessageHeaderAccessor headerAccessor) {
        
        Map<String, Object> response = new HashMap<>();
        
        try {
            String userId = getUserId(headerAccessor);
            String sessionId = headerAccessor.getSessionId();
            
            if (userId == null) {
                response.put("success", false);
                response.put("message", "User not authenticated");
                return response;
            }

            if (!hasAccess(userId)) {
                response.put("success", false);
                response.put("message", "Unauthorized access");
                return response;
            }

            request.setLoginId(userId);
            RecordLockingResponseDTO lockResponse = recordLockingService.unLockRecord(
                request.getLockSN(), 
                request.getModuleCode(), 
                userId, 
                request.getBusinessUnit()
            );

            response.put("success", lockResponse.isSuccess());
            response.put("message", lockResponse.getMessage());
            response.put("lockStatus", "UNLOCKED");
            response.put("moduleCode", request.getModuleCode());
            response.put("lockSN", request.getLockSN());
            response.put("businessUnit", request.getBusinessUnit());

            if (lockResponse.isSuccess()) {
                redisService.publishLockNotification(
                    request.getModuleCode(),
                    request.getLockSN(),
                    request.getBusinessUnit(),
                    "UNLOCKED",
                    userId,
                    sessionId
                );
            }

        } catch (Exception e) {
            logger.error("Failed to release lock", e);
            response.put("success", false);
            response.put("message", "Failed to release lock: " + e.getMessage());
        }

        return response;
    }

    @SubscribeMapping("/topics/lock.{moduleCode}.{lockSN}.{businessUnit}")
    public Map<String, Object> subscribeLockStatus(@DestinationVariable String moduleCode,
                                                   @DestinationVariable Long lockSN,
                                                   @DestinationVariable String businessUnit,
                                                   SimpMessageHeaderAccessor headerAccessor) {
        
        Map<String, Object> response = new HashMap<>();
        
        try {
            String userId = getUserId(headerAccessor);
            
            if (userId == null) {
                response.put("success", false);
                response.put("message", "User not authenticated");
                return response;
            }

            RecordLockingRequestDTO request = new RecordLockingRequestDTO();
            request.setModuleCode(moduleCode);
            request.setLockSN(lockSN);
            request.setBusinessUnit(businessUnit);
            request.setLoginId(userId);

            if (request.validate()) {
                var lockStatus = recordLockingService.getRecordLockStatus(
                    lockSN, moduleCode, userId, businessUnit, false
                );

                response.put("success", true);
                response.put("moduleCode", moduleCode);
                response.put("lockSN", lockSN);
                response.put("businessUnit", businessUnit);
                response.put("lockStatus", lockStatus.getLockStatus());
                response.put("lockHolder", lockStatus.getLockedByLoginId());
                response.put("lockTime", lockStatus.getLockDateTime());
            }

        } catch (Exception e) {
            logger.error("Failed to get lock status", e);
            response.put("success", false);
            response.put("message", "Failed to get lock status: " + e.getMessage());
        }

        return response;
    }

    @MessageMapping("/heartbeat")
    public void handleHeartbeat(SimpMessageHeaderAccessor headerAccessor) {
        String sessionId = headerAccessor.getSessionId();
        String userId = getUserId(headerAccessor);
        
        if (sessionId != null && userId != null) {
            logger.debug("Received heartbeat from user: {} session: {}", userId, sessionId);
            connectionManager.sendToUser(userId, "/queue/heartbeat", "pong");
        }
    }

    private String getUserId(SimpMessageHeaderAccessor headerAccessor) {
        Principal user = headerAccessor.getUser();
        if (user != null) {
            return user.getName();
        }
        
        Map<String, Object> sessionAttributes = headerAccessor.getSessionAttributes();
        if (sessionAttributes != null) {
            return (String) sessionAttributes.get("USER_ID");
        }
        
        return null;
    }

    private boolean hasAccess(String userId) {
        try {
            Map<String, MenuItemDTO> menuAccessMap = 
                (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
            
            String[] menuAccessMapValues = {
                "APQfrmApqProcess1075", "AMfrmAmType472", "AMfrmAMAudit384", "CMfrmCmProcess1130",
                "DMfrmDmProcess646", "FMEfrmFmeProcess1098", "GTfrmGTCalibration231", "IPfrmIpInspect4",
                "RIfrmRIInspect2", "RSKfrmRskProcess1114", "SFEfrmSfeProcess822", "SNfrmSnConfiguration5",
                "SFEfrmSnSpecInstruct828", "SNfrmSnSpecInstruct218", "SFEfrmManufacturingPlan822",
                "SFEfrmGOperation828", "MDfrmOperation953", "MDfrmRouting953", "SFEfrmSfeWorkInstructions822",
                "SFEfrmGRouting829", "NCfrmNcProcess65", "CAfrmCaProcess1", "CHfrmChProcess502"
            };
            
            return StringHelper.doesUserHaveAccessList(
                EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, 
                menuAccessMapValues, 
                menuAccessMap
            );
            
        } catch (Exception e) {
            logger.warn("Failed to check user access for: {}", userId, e);
            return false;
        }
    }
}