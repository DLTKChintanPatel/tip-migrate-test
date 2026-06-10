// LINT_TAG A3E579DFA68B6466A49BABD39AC4C9D6CA1DAF40343DF8E5F3A64CCBA1C7F14
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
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
import com.tiptech.tipqaweb.service.PushNotificationService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpSession;
import java.util.Date;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

@RestController(value = "RecordLockingController")
public class RecordLockingController {

    final static Logger logger = LogManager.getLogger(RecordLockingController.class);

    @Autowired
    RecordLockingService recordLockingService;
    
    @Autowired
    private PushNotificationService pushNotificationService;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "/lockRecord", method = RequestMethod.PUT)
    public RecordLockingResponseDTO lockRecord(@RequestBody RecordLockingRequestDTO req) {
        RecordLockingResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"APQfrmApqProcess1075", "AMfrmAmType472", "AMfrmAMAudit384", "CMfrmCmProcess1130", "DMfrmDmProcess646", "FMEfrmFmeProcess1098", "GTfrmGTCalibration231", "IPfrmIpInspect4", "RIfrmRIInspect2", "RSKfrmRskProcess1114",
        "SFEfrmSfeProcess822", "SNfrmSnConfiguration5", "SFEfrmSnSpecInstruct828", "SNfrmSnSpecInstruct218", "SFEfrmManufacturingPlan822", "SFEfrmGOperation828", "MDfrmOperation953", "MDfrmRouting953", "SFEfrmSfeWorkInstructions822", "SFEfrmGRouting829"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    Long lockSN = req.getLockSN();
                    String moduleCode = req.getModuleCode();
                    String loginId = req.getLoginId();
                    String businessUnit = req.getBusinessUnit();
                    response = recordLockingService.lockRecord(lockSN, moduleCode, loginId, businessUnit, false);
                    if (response.isSuccess()) {
                        pushNotificationService.publish(req.getModuleCode() + req.getLockSN() + req.getBusinessUnit(), response.getLockStatus());
                    }
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RecordLockingResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/lockRecordWithValue", method = RequestMethod.PUT)
    public RecordLockingResponseDTO lockRecordWithValue(@RequestBody RecordLockingRequestDTO req) {
        RecordLockingResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"APQfrmApqProcess1075", "AMfrmAmType472", "AMfrmAMAudit384", "CMfrmCmProcess1130", "DMfrmDmProcess646", "FMEfrmFmeProcess1098", "GTfrmGTCalibration231", "IPfrmIpInspect4", "RIfrmRIInspect2", "RSKfrmRskProcess1114",
        "SFEfrmSfeProcess822", "SNfrmSnConfiguration5", "SFEfrmSnSpecInstruct828", "SNfrmSnSpecInstruct218", "SFEfrmManufacturingPlan822", "SFEfrmGOperation828", "MDfrmOperation953", "MDfrmRouting953", "SFEfrmSfeWorkInstructions822", "SFEfrmGRouting829"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    Long lockSN = req.getLockSN();
                    String moduleCode = req.getModuleCode();
                    String loginId = req.getLoginId();
                    String lockValue = req.getLockValue();
                    String businessUnit = req.getBusinessUnit();
                    response = recordLockingService.lockRecordWithValue(lockSN, moduleCode, loginId, lockValue, businessUnit, false);
                    if (response.isSuccess()) {
                        // Use lockValue instead of lockSN for topic when lockValue is provided (for alphanumeric identifiers like work orders)
                        String topic = req.getModuleCode() + (lockValue != null ? lockValue : req.getLockSN()) + req.getBusinessUnit();
                        logger.info("lockRecordWithValue: Publishing lock notification to topic: {}, lockStatus: {}", topic, response.getLockStatus());
                        pushNotificationService.publish(topic, response.getLockStatus());
                    }
                }
            }else{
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
                "SFEfrmSfeProcess822", "SNfrmSnConfiguration5", "SFEfrmSnSpecInstruct828", "SNfrmSnSpecInstruct218", "SFEfrmManufacturingPlan822", "SFEfrmGOperation828", "MDfrmOperation953", "MDfrmRouting953", "SFEfrmSfeWorkInstructions822", "SFEfrmGRouting829"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    Long lockSN = req.getLockSN();
                    String moduleCode = req.getModuleCode();
                    String loginId = req.getLoginId();
                    String businessUnit = req.getBusinessUnit();
                    response = recordLockingService.unLockRecord(lockSN, moduleCode, loginId, businessUnit);

                }
            }else{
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
        "CAfrmCaType416", "CAfrmCaProcess1", "DMfrmDmProcess646", "FMEfrmFmeProcess1098", "GTfrmGTCalibration231", "IPfrmIpInspect4", "NCfrmNcProcess65", "RIfrmRIInspect2", "RSKfrmRskProcess1114", "SFEfrmSfeProcess822", "SNfrmSnConfiguration5",
                "SFEfrmSnSpecInstruct828", "SNfrmSnSpecInstruct218", "SFEfrmManufacturingPlan822", "SFEfrmGOperation828", "MDfrmOperation953", "MDfrmRouting953", "SFEfrmSfeWorkInstructions822", "SFEfrmGRouting829"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = recordLockingService.getRecordLockStatus(aRequest.getLockSN(), aRequest.getModuleCode(), aRequest.getLoginId(), aRequest.getBusinessUnit(), false);
                }
            }else{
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

    @RequestMapping(value = "/recordLockStatusWithValue", method = RequestMethod.PUT)
    public @ResponseBody RecordLockStatusDTO getRecordLockStatusWithValue(@RequestBody RecordLockingRequestDTO aRequest) {
        RecordLockStatusDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtMaintBase231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = recordLockingService.getRecordLockStatusWithValue(aRequest.getLockSN(), aRequest.getModuleCode(), aRequest.getLoginId(), aRequest.getLockValue(), aRequest.getBusinessUnit(), false);
                }
            }else{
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

    @RequestMapping(value = "/getRecordLockQueryResult", method = RequestMethod.PUT)
    public RecordLockQueryResponseDTO getRecordLockQueryResult(@RequestBody RecordLockQueryRequestDTO request) {
        RecordLockQueryResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmGLockFile326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = recordLockingService.getRecordLockQueryResult(request);
            }else{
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
            }else{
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
            }else{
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
            }else{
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
    
    @RequestMapping(value = "/performMassRecordLock", method = RequestMethod.PUT)
    public RecordLockingResponseDTO performMassRecordLock(@RequestBody MassRecordLockRequestDTO request) {
        RecordLockingResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaProcess1","NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = recordLockingService.performMassRecordLock(request);
            }else{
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
                        pushNotificationService.publish(request.getModuleCode() + request.getLockSN() + request.getBusinessUnit(), response.getLockStatus());
                    }
                }
            }else{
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

    @RequestMapping(value = "/recordNotify", method = RequestMethod.PUT)
    public RecordLockingResponseDTO recordNotify(@RequestBody RecordLockingRequestDTO req) {
        RecordLockingResponseDTO response = new RecordLockingResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"APQfrmApqProcess1075", "AMfrmAmType472", "AMfrmAMAudit384", "CMfrmCmProcess1130", "DMfrmDmProcess646", "FMEfrmFmeProcess1098", "GTfrmGTCalibration231", "IPfrmIpInspect4", "RIfrmRIInspect2", "RSKfrmRskProcess1114",
                "SFEfrmSfeProcess822", "SNfrmSnConfiguration5", "SFEfrmSnSpecInstruct828", "SNfrmSnSpecInstruct218", "SFEfrmManufacturingPlan822", "SFEfrmGOperation828", "MDfrmOperation953", "MDfrmRouting953", "SFEfrmSfeWorkInstructions822", "SFEfrmGRouting829"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    // Build notification topic: use lockValue if provided (for alphanumeric identifiers), otherwise use lockSN
                    String topic = req.getModuleCode() + (req.getLockValue() != null ? req.getLockValue() : req.getLockSN()) + req.getBusinessUnit();

                    // Create notification payload with lock status structure
                    RecordLockStatusDTO payload = new RecordLockStatusDTO();
                    payload.setLockSn(req.getLockSN());
                    payload.setModuleCode(req.getModuleCode());
                    payload.setLockedBy(req.getLoginId());
                    payload.setLockValue(req.getLockValue());
                    payload.setIsLocked(true);
                    payload.setDateLocked(new Date());

                    // Send notification
                    pushNotificationService.publish(topic, payload);

                    response.setSuccess(true);
                    response.setMessage("Notification sent successfully");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                    logger.info("Record notification sent for module: {}, SN: {}", req.getModuleCode(), req.getLockSN());
                } else {
                    response.setSuccess(false);
                    response.setMessage("Invalid request parameters");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Error sending record notification: {}", e.getMessage(), e);
            response.setSuccess(false);
            response.setMessage("Error sending notification: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
