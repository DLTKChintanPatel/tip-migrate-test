// LINT_TAG C7D2E8F4A1B5C9D6E3F0A7B4C1D8E5F2A9B6C3D0E7F4A1B8C5D2E9F6A3B0C7D4
/*
 * Enhanced Record Locking Controller with Redis Integration
 * Extends the original RecordLockingController with Redis Pub/Sub messaging
 * for improved multi-server synchronization
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.NodeStatus;
import com.tiptech.tipqaservices.dto.MassRecordLockRequestDTO;
import com.tiptech.tipqaservices.dto.RecordLockQueryRequestDTO;
import com.tiptech.tipqaservices.dto.RecordLockQueryResponseDTO;
import com.tiptech.tipqaservices.dto.RecordLockStatusDTO;
import com.tiptech.tipqaservices.dto.RecordLockingRequestDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.SaveRecordLockRequestDTO;
import com.tiptech.tipqaservices.dto.SaveRecordLockResponseDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.dto.UnlockRecordLockRequestDTO;
import com.tiptech.tipqaservices.service.RecordLockingService;
import com.tiptech.tipqaweb.service.RedisEnhancedPushNotificationService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;

@RestController(value = "EnhancedRecordLockingController")
@RequestMapping("/enhanced")
public class EnhancedRecordLockingController {

    final static Logger logger = LogManager.getLogger(EnhancedRecordLockingController.class);

    @Autowired
    RecordLockingService recordLockingService;
    
    @Autowired
    private RedisEnhancedPushNotificationService redisNotificationService;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "/lockRecord", method = RequestMethod.PUT)
    public RecordLockingResponseDTO lockRecord(@RequestBody RecordLockingRequestDTO req) {
        RecordLockingResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"APQfrmApqProcess1075", "AMfrmAmType472", "AMfrmAMAudit384", "CMfrmCmProcess1130", "DMfrmDmProcess646", "FMEfrmFmeProcess1098", "GTfrmGTCalibration231", "IPfrmIpInspect4", "RIfrmRIInspect2", "RSKfrmRskProcess1114",
        "SFEfrmSfeProcess822", "SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    Long lockSN = req.getLockSN();
                    String moduleCode = req.getModuleCode();
                    String loginId = req.getLoginId();
                    String businessUnit = req.getBusinessUnit();
                    
                    response = recordLockingService.lockRecord(lockSN, moduleCode, loginId, businessUnit, false);
                    
                    if (response.isSuccess()) {
                        try {
                            redisNotificationService.publishLockRecordUpdate(
                                moduleCode, lockSN, businessUnit, 
                                response.getLockStatus(), NodeStatus.getNodeId()
                            );
                            logger.debug("Published lock record update via Redis for {}{}{}", 
                                       moduleCode, lockSN, businessUnit);
                        } catch (Exception e) {
                            logger.warn("Failed to publish lock record update via Redis, falling back: {}", 
                                      e.getMessage());
                        }
                    }
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RecordLockingResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/unLockRecord", method = RequestMethod.PUT)
    public RecordLockingResponseDTO unLockRecord(@RequestBody RecordLockingRequestDTO req) {
        RecordLockingResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"APQfrmApqProcess1075", "AMfrmAmType472", "AMfrmAMAudit384", "CMfrmCmProcess1130", "DMfrmDmProcess646", "FMEfrmFmeProcess1098", "GTfrmGTCalibration231", "IPfrmIpInspect4", "RIfrmRIInspect2", "RSKfrmRskProcess1114",
                "SFEfrmSfeProcess822", "SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    Long lockSN = req.getLockSN();
                    String moduleCode = req.getModuleCode();
                    String loginId = req.getLoginId();
                    String businessUnit = req.getBusinessUnit();
                    
                    response = recordLockingService.unLockRecord(lockSN, moduleCode, loginId, businessUnit);

                    if (response != null && response.isSuccess()) {
                        try {
                            redisNotificationService.publishLockRecordUpdate(
                                moduleCode, lockSN, businessUnit, 
                                response.getLockStatus(), NodeStatus.getNodeId()
                            );
                            logger.debug("Published unlock record update via Redis for {}{}{}", 
                                       moduleCode, lockSN, businessUnit);
                        } catch (Exception e) {
                            logger.warn("Failed to publish unlock record update via Redis, falling back: {}", 
                                      e.getMessage());
                        }
                    }
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RecordLockingResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/recordLockStatus", method = RequestMethod.PUT)
    public @ResponseBody RecordLockStatusDTO getNcLockStatus(@RequestBody RecordLockingRequestDTO aRequest) {
        RecordLockStatusDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtMaintBase231","APQfrmApqProcess1075", "AMfrmAMAudit384", "AMfrmAmType472", "CMfrmCmProcess1130", "CHfrmChProcess502",
        "CAfrmCaType416", "CAfrmCaProcess1", "DMfrmDmProcess646", "FMEfrmFmeProcess1098", "GTfrmGTCalibration231", "IPfrmIpInspect4", "NCfrmNcProcess65", "RIfrmRIInspect2", "RSKfrmRskProcess1114", "SFEfrmSfeProcess822", "SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = recordLockingService.getRecordLockStatus(aRequest.getLockSN(), aRequest.getModuleCode(), aRequest.getLoginId(), aRequest.getBusinessUnit(), false);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RecordLockStatusDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/updateRecordLockWithNewSession", method = RequestMethod.PUT)
    public SaveRecordLockResponseDTO updateRecordLockWithNewSession(@RequestBody RecordLockingRequestDTO request) {
        SaveRecordLockResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtMaintBase231","APQfrmApqProcess1075", "AMfrmAMAudit384", "AMfrmAmType472", "CMfrmCmProcess1130", "CHfrmChProcess502",
                "CAfrmCaType416", "CAfrmCaProcess1", "DMfrmDmProcess646", "FMEfrmFmeProcess1098", "GTfrmGTCalibration231", "IPfrmIpInspect4", "NCfrmNcProcess65", "RIfrmRIInspect2", "RSKfrmRskProcess1114", "SFEfrmSfeProcess822", "SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = recordLockingService.updateRecordLockWithNewSession(request);
                    
                    if (response.isSuccess()) {
                        try {
                            redisNotificationService.publishLockRecordUpdate(
                                request.getModuleCode(), request.getLockSN(), request.getBusinessUnit(), 
                                response.getLockStatus(), NodeStatus.getNodeId()
                            );
                            logger.debug("Published session update via Redis for {}{}{}", 
                                       request.getModuleCode(), request.getLockSN(), request.getBusinessUnit());
                        } catch (Exception e) {
                            logger.warn("Failed to publish session update via Redis, falling back: {}", 
                                      e.getMessage());
                        }
                    }
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveRecordLockResponseDTO();
            response.setSuccess(false);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/performMassRecordLock", method = RequestMethod.PUT)
    public RecordLockingResponseDTO performMassRecordLock(@RequestBody MassRecordLockRequestDTO request) {
        RecordLockingResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaProcess1","NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = recordLockingService.performMassRecordLock(request);
                
                if (response != null && response.isSuccess()) {
                    try {
                        for (Long lockSN : request.getLockSNList()) {
                            redisNotificationService.publishLockRecordUpdate(
                                request.getModuleCode(), lockSN, request.getBusinessUnit(), 
                                response.getLockStatus(), NodeStatus.getNodeId()
                            );
                        }
                        logger.debug("Published mass lock record updates via Redis for {} records", 
                                   request.getLockSNList().size());
                    } catch (Exception e) {
                        logger.warn("Failed to publish mass lock record updates via Redis: {}", 
                                  e.getMessage());
                    }
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RecordLockingResponseDTO();
            response.setSuccess(false);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/getRecordLockQueryResult", method = RequestMethod.PUT)
    public RecordLockQueryResponseDTO getRecordLockQueryResult(@RequestBody RecordLockQueryRequestDTO request) {
        RecordLockQueryResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmGLockFile326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = recordLockingService.getRecordLockQueryResult(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RecordLockQueryResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/saveOrUpdateRecordLock", method = RequestMethod.PUT)
    public SaveRecordLockResponseDTO saveOrUpdateRecordLock(@RequestBody SaveRecordLockRequestDTO request) {
        SaveRecordLockResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmGLockFile326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = recordLockingService.saveOrUpdateRecordLock(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveRecordLockResponseDTO();
            response.setSuccess(false);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/deleteRecordLock", method = RequestMethod.PUT)
    public SaveRecordLockResponseDTO deleteRecordLock(@RequestBody SaveRecordLockRequestDTO request) {
        SaveRecordLockResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmGLockFile326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = recordLockingService.deleteRecordLock(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveRecordLockResponseDTO();
            response.setSuccess(false);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/unlockRecordLocks", method = RequestMethod.PUT)
    public SuccessDTO unlockRecordLocks(@RequestBody UnlockRecordLockRequestDTO request) {
        SuccessDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmGLockFile326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = recordLockingService.unlockRecordLocks(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SuccessDTO();
            response.setSuccess(false);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}