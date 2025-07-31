// LINT_TAG 9B4F1A2C3D5E6F7A8B9C0D1E2F3A4B5C6D7E8F9A0B1C2D3E4F5A6B7C8D9E0F1A
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaweb.dto.MultiSessionDetectionDTO;
import com.tiptech.tipqaweb.dto.SessionConflictNotificationDTO;
import com.tiptech.tipqaweb.dto.SessionStatusDTO;
import com.tiptech.tipqaweb.service.MultiSessionDetectionService;
import com.tiptech.tipqaweb.service.PushNotificationService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;

@RestController(value = "MultiSessionDetectionController")
public class MultiSessionDetectionController {

    final static Logger logger = LogManager.getLogger(MultiSessionDetectionController.class);

    @Autowired
    private MultiSessionDetectionService multiSessionDetectionService;
    
    @Autowired
    private PushNotificationService pushNotificationService;

    @Autowired
    private HttpSession httpSession;

    /**
     * Register a new session for a specific record
     */
    @RequestMapping(value = "/registerSession", method = RequestMethod.POST)
    @ResponseBody
    public SessionStatusDTO registerSession(@RequestBody MultiSessionDetectionDTO request) {
        SessionStatusDTO response = new SessionStatusDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"APQfrmApqProcess1075", "AMfrmAmType472", "AMfrmAMAudit384", "CMfrmCmProcess1130", 
            "DMfrmDmProcess646", "FMEfrmFmeProcess1098", "GTfrmGTCalibration231", "IPfrmIpInspect4", "RIfrmRIInspect2", 
            "RSKfrmRskProcess1114", "SFEfrmSfeProcess822", "SNfrmSnConfiguration5", "NCfrmNcProcess65"};

        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = multiSessionDetectionService.registerSession(
                        request.getRecordId(),
                        request.getModuleCode(),
                        request.getUserId(),
                        request.getSessionId(),
                        request.getBusinessUnit(),
                        request.getBrowserTabId()
                    );

                    // Notify other sessions about new session registration
                    if (response.isSuccess()) {
                        String topic = multiSessionDetectionService.createSessionTopic(
                            request.getModuleCode(), request.getRecordId(), request.getBusinessUnit());
                        
                        SessionConflictNotificationDTO notification = new SessionConflictNotificationDTO();
                        notification.setEventType("SESSION_REGISTERED");
                        notification.setUserId(request.getUserId());
                        notification.setSessionId(request.getSessionId());
                        notification.setBrowserTabId(request.getBrowserTabId());
                        notification.setRecordId(request.getRecordId());
                        notification.setModuleCode(request.getModuleCode());
                        notification.setBusinessUnit(request.getBusinessUnit());
                        notification.setMessage("New session detected for this record");
                        
                        pushNotificationService.publish(topic, notification);
                    }
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setSuccess(false);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }

    /**
     * Update session activity (heartbeat)
     */
    @RequestMapping(value = "/updateSessionActivity", method = RequestMethod.PUT)
    @ResponseBody
    public SessionStatusDTO updateSessionActivity(@RequestBody MultiSessionDetectionDTO request) {
        SessionStatusDTO response = new SessionStatusDTO();
        
        try {
            if (request != null && request.validate()) {
                response = multiSessionDetectionService.updateSessionActivity(
                    request.getRecordId(),
                    request.getModuleCode(),
                    request.getUserId(),
                    request.getSessionId(),
                    request.getBusinessUnit(),
                    request.getBrowserTabId()
                );
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setSuccess(false);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }

    /**
     * Unregister a session
     */
    @RequestMapping(value = "/unregisterSession", method = RequestMethod.DELETE)
    @ResponseBody
    public SessionStatusDTO unregisterSession(@RequestBody MultiSessionDetectionDTO request) {
        SessionStatusDTO response = new SessionStatusDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"APQfrmApqProcess1075", "AMfrmAmType472", "AMfrmAMAudit384", "CMfrmCmProcess1130", 
            "DMfrmDmProcess646", "FMEfrmFmeProcess1098", "GTfrmGTCalibration231", "IPfrmIpInspect4", "RIfrmRIInspect2", 
            "RSKfrmRskProcess1114", "SFEfrmSfeProcess822", "SNfrmSnConfiguration5", "NCfrmNcProcess65"};

        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = multiSessionDetectionService.unregisterSession(
                        request.getRecordId(),
                        request.getModuleCode(),
                        request.getUserId(),
                        request.getSessionId(),
                        request.getBusinessUnit(),
                        request.getBrowserTabId()
                    );

                    // Notify other sessions about session removal
                    if (response.isSuccess()) {
                        String topic = multiSessionDetectionService.createSessionTopic(
                            request.getModuleCode(), request.getRecordId(), request.getBusinessUnit());
                        
                        SessionConflictNotificationDTO notification = new SessionConflictNotificationDTO();
                        notification.setEventType("SESSION_UNREGISTERED");
                        notification.setUserId(request.getUserId());
                        notification.setSessionId(request.getSessionId());
                        notification.setBrowserTabId(request.getBrowserTabId());
                        notification.setRecordId(request.getRecordId());
                        notification.setModuleCode(request.getModuleCode());
                        notification.setBusinessUnit(request.getBusinessUnit());
                        notification.setMessage("Session closed for this record");
                        
                        pushNotificationService.publish(topic, notification);
                    }
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setSuccess(false);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }

    /**
     * Check for session conflicts before saving
     */
    @RequestMapping(value = "/checkSessionConflicts", method = RequestMethod.POST)
    @ResponseBody
    public SessionStatusDTO checkSessionConflicts(@RequestBody MultiSessionDetectionDTO request) {
        SessionStatusDTO response = new SessionStatusDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"APQfrmApqProcess1075", "AMfrmAmType472", "AMfrmAMAudit384", "CMfrmCmProcess1130", 
            "DMfrmDmProcess646", "FMEfrmFmeProcess1098", "GTfrmGTCalibration231", "IPfrmIpInspect4", "RIfrmRIInspect2", 
            "RSKfrmRskProcess1114", "SFEfrmSfeProcess822", "SNfrmSnConfiguration5", "NCfrmNcProcess65"};

        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = multiSessionDetectionService.checkForConflicts(
                        request.getRecordId(),
                        request.getModuleCode(),
                        request.getUserId(),
                        request.getSessionId(),
                        request.getBusinessUnit(),
                        request.getBrowserTabId(),
                        request.getLastModifiedTime()
                    );

                    // If conflicts detected, notify the user to refresh
                    if (!response.isSuccess() && response.hasConflicts()) {
                        String topic = multiSessionDetectionService.createSessionTopic(
                            request.getModuleCode(), request.getRecordId(), request.getBusinessUnit());
                        
                        SessionConflictNotificationDTO notification = new SessionConflictNotificationDTO();
                        notification.setEventType("CONFLICT_DETECTED");
                        notification.setUserId(request.getUserId());
                        notification.setSessionId(request.getSessionId());
                        notification.setBrowserTabId(request.getBrowserTabId());
                        notification.setRecordId(request.getRecordId());
                        notification.setModuleCode(request.getModuleCode());
                        notification.setBusinessUnit(request.getBusinessUnit());
                        notification.setMessage("Conflict detected: Please refresh your screen before saving");
                        notification.setConflictDetails(response.getConflictDetails());
                        
                        pushNotificationService.publish(topic, notification);
                    }
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setSuccess(false);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }

    /**
     * Get active sessions for a record
     */
    @RequestMapping(value = "/getActiveSessions", method = RequestMethod.POST)
    @ResponseBody
    public SessionStatusDTO getActiveSessions(@RequestBody MultiSessionDetectionDTO request) {
        SessionStatusDTO response = new SessionStatusDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"APQfrmApqProcess1075", "AMfrmAmType472", "AMfrmAMAudit384", "CMfrmCmProcess1130", 
            "DMfrmDmProcess646", "FMEfrmFmeProcess1098", "GTfrmGTCalibration231", "IPfrmIpInspect4", "RIfrmRIInspect2", 
            "RSKfrmRskProcess1114", "SFEfrmSfeProcess822", "SNfrmSnConfiguration5", "NCfrmNcProcess65"};

        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = multiSessionDetectionService.getActiveSessions(
                        request.getRecordId(),
                        request.getModuleCode(),
                        request.getBusinessUnit()
                    );
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setSuccess(false);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }

    /**
     * WebSocket endpoint for real-time session notifications
     */
    @MessageMapping("/sessionActivity")
    @SendTo("/topics/sessions")
    public SessionConflictNotificationDTO broadcastSessionActivity(MultiSessionDetectionDTO sessionUpdate) {
        try {
            // Update session activity
            multiSessionDetectionService.updateSessionActivity(
                sessionUpdate.getRecordId(),
                sessionUpdate.getModuleCode(),
                sessionUpdate.getUserId(),
                sessionUpdate.getSessionId(),
                sessionUpdate.getBusinessUnit(),
                sessionUpdate.getBrowserTabId()
            );

            // Create notification
            SessionConflictNotificationDTO notification = new SessionConflictNotificationDTO();
            notification.setEventType("SESSION_ACTIVITY");
            notification.setUserId(sessionUpdate.getUserId());
            notification.setSessionId(sessionUpdate.getSessionId());
            notification.setBrowserTabId(sessionUpdate.getBrowserTabId());
            notification.setRecordId(sessionUpdate.getRecordId());
            notification.setModuleCode(sessionUpdate.getModuleCode());
            notification.setBusinessUnit(sessionUpdate.getBusinessUnit());
            notification.setMessage("Session activity updated");

            return notification;
        } catch (Exception e) {
            logger.error("Error broadcasting session activity: " + e.getMessage(), e);
            
            SessionConflictNotificationDTO errorNotification = new SessionConflictNotificationDTO();
            errorNotification.setEventType("ERROR");
            errorNotification.setMessage("Error updating session activity");
            return errorNotification;
        }
    }
}