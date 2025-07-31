package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.RecordLockingRequestDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.RecordLockStatusDTO;
import com.tiptech.tipqaservices.service.RecordLockingService;
import com.tiptech.tipqaweb.service.DistributedLockService;
import com.tiptech.tipqaweb.service.DistributedLockService.LockInfo;
import com.tiptech.tipqaweb.service.PushNotificationService;
import com.tiptech.tipqaweb.service.WebSocketConnectionHandler;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpSession;
import java.util.Map;

@RestController
@RequestMapping("/api/distributed-lock")
public class DistributedLockController {

    private static final Logger logger = LogManager.getLogger(DistributedLockController.class);

    @Autowired
    private RecordLockingService recordLockingService;

    @Autowired
    private DistributedLockService distributedLockService;

    @Autowired
    private WebSocketConnectionHandler connectionHandler;

    @Autowired
    private PushNotificationService pushNotificationService;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "/lockRecord", method = RequestMethod.PUT)
    public RecordLockingResponseDTO lockRecordWithDistribution(@RequestBody RecordLockingRequestDTO req) {
        RecordLockingResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"APQfrmApqProcess1075", "AMfrmAmType472", "AMfrmAMAudit384", "CMfrmCmProcess1130", 
            "DMfrmDmProcess646", "FMEfrmFmeProcess1098", "GTfrmGTCalibration231", "IPfrmIpInspect4", "RIfrmRIInspect2", 
            "RSKfrmRskProcess1114", "SFEfrmSfeProcess822", "SNfrmSnConfiguration5"};
        
        try {
            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    Long lockSN = req.getLockSN();
                    String moduleCode = req.getModuleCode();
                    String loginId = req.getLoginId();
                    String businessUnit = req.getBusinessUnit();
                    String sessionId = httpSession.getId();

                    boolean distributedLockAcquired = distributedLockService.acquireDistributedLock(
                        lockSN, moduleCode, loginId, sessionId, businessUnit);

                    if (distributedLockAcquired) {
                        response = recordLockingService.lockRecord(lockSN, moduleCode, loginId, businessUnit, false);
                        
                        if (!response.isSuccess()) {
                            distributedLockService.releaseDistributedLock(lockSN, moduleCode, loginId, sessionId, businessUnit);
                        } else {
                            logger.info("Successfully acquired both distributed and database locks for record: {} module: {} user: {}", 
                                lockSN, moduleCode, loginId);
                        }
                    } else {
                        response = new RecordLockingResponseDTO();
                        response.setSuccess(false);
                        response.setMessage("Record is currently locked by another user in the distributed system.");
                        
                        LockInfo lockInfo = distributedLockService.getLockStatus(lockSN, moduleCode, businessUnit);
                        if (lockInfo != null) {
                            RecordLockStatusDTO lockStatus = new RecordLockStatusDTO(
                                lockSN, moduleCode, lockInfo.getLoginId(), 
                                new java.util.Date(lockInfo.getLockTime()), businessUnit, true);
                            response.setLockStatus(lockStatus);
                        }
                    }
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Error acquiring distributed lock for record: {} module: {}", req.getLockSN(), req.getModuleCode(), e);
            response = new RecordLockingResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/unLockRecord", method = RequestMethod.PUT)
    public RecordLockingResponseDTO unlockRecordWithDistribution(@RequestBody RecordLockingRequestDTO req) {
        RecordLockingResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"APQfrmApqProcess1075", "AMfrmAmType472", "AMfrmAMAudit384", "CMfrmCmProcess1130", 
            "DMfrmDmProcess646", "FMEfrmFmeProcess1098", "GTfrmGTCalibration231", "IPfrmIpInspect4", "RIfrmRIInspect2", 
            "RSKfrmRskProcess1114", "SFEfrmSfeProcess822", "SNfrmSnConfiguration5"};
        
        try {
            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    Long lockSN = req.getLockSN();
                    String moduleCode = req.getModuleCode();
                    String loginId = req.getLoginId();
                    String businessUnit = req.getBusinessUnit();
                    String sessionId = httpSession.getId();

                    response = recordLockingService.unLockRecord(lockSN, moduleCode, loginId, businessUnit);
                    
                    if (response != null && response.isSuccess()) {
                        boolean distributedLockReleased = distributedLockService.releaseDistributedLock(
                            lockSN, moduleCode, loginId, sessionId, businessUnit);
                        
                        if (distributedLockReleased) {
                            logger.info("Successfully released both distributed and database locks for record: {} module: {} user: {}", 
                                lockSN, moduleCode, loginId);
                        } else {
                            logger.warn("Database lock released but distributed lock release failed for record: {} module: {} user: {}", 
                                lockSN, moduleCode, loginId);
                        }
                    }
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Error releasing distributed lock for record: {} module: {}", req.getLockSN(), req.getModuleCode(), e);
            response = new RecordLockingResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/distributedLockStatus", method = RequestMethod.PUT)
    public @ResponseBody RecordLockStatusDTO getDistributedLockStatus(@RequestBody RecordLockingRequestDTO aRequest) {
        RecordLockStatusDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtMaintBase231","APQfrmApqProcess1075", "AMfrmAMAudit384", "AMfrmAmType472", 
            "CMfrmCmProcess1130", "CHfrmChProcess502", "CAfrmCaType416", "CAfrmCaProcess1", "DMfrmDmProcess646", 
            "FMEfrmFmeProcess1098", "GTfrmGTCalibration231", "IPfrmIpInspect4", "NCfrmNcProcess65", "RIfrmRIInspect2", 
            "RSKfrmRskProcess1114", "SFEfrmSfeProcess822", "SNfrmSnConfiguration5"};
        
        try {
            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    LockInfo lockInfo = distributedLockService.getLockStatus(
                        aRequest.getLockSN(), aRequest.getModuleCode(), aRequest.getBusinessUnit());
                    
                    if (lockInfo != null) {
                        response = new RecordLockStatusDTO(
                            aRequest.getLockSN(), 
                            aRequest.getModuleCode(), 
                            lockInfo.getLoginId(), 
                            new java.util.Date(lockInfo.getLockTime()), 
                            aRequest.getBusinessUnit(), 
                            true
                        );
                    } else {
                        response = recordLockingService.getRecordLockStatus(
                            aRequest.getLockSN(), aRequest.getModuleCode(), 
                            aRequest.getLoginId(), aRequest.getBusinessUnit(), false);
                    }
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Error getting distributed lock status for record: {} module: {}", aRequest.getLockSN(), aRequest.getModuleCode(), e);
            response = new RecordLockStatusDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/connectionStatus", method = RequestMethod.GET)
    public @ResponseBody Map<String, Object> getConnectionStatus() {
        Map<String, Object> status = Map.of(
            "activeConnections", connectionHandler.getActiveSessionCount(),
            "sessionId", httpSession.getId(),
            "timestamp", System.currentTimeMillis()
        );
        return status;
    }
}