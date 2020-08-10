// LINT_TAG EA45E972D0BC4CE31000D1607ED4437623B1A6B73334BB50F63F3F0DD2D2B9DA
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

@RestController(value = "RecordLockingController")
public class RecordLockingController {

    final static Logger logger = LogManager.getLogger(RecordLockingController.class);

    @Autowired
    RecordLockingService recordLockingService;
    
    @Autowired
    private PushNotificationService pushNotificationService;

    @RequestMapping(value = "/lockRecord", method = RequestMethod.PUT)
    public RecordLockingResponseDTO lockRecord(@RequestBody RecordLockingRequestDTO req) {
        RecordLockingResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                Long lockSN = req.getLockSN();
                String moduleCode = req.getModuleCode();
                String loginId = req.getLoginId();
                String businessUnit = req.getBusinessUnit();
                response = recordLockingService.lockRecord(lockSN, moduleCode, loginId, businessUnit, false);
                if(response.isSuccess()) {        
                    pushNotificationService.publish(req.getModuleCode()+req.getLockSN()+req.getBusinessUnit(), response.getLockStatus());
                }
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
        try {
            if (req != null && req.validate()) {
                Long lockSN = req.getLockSN();
                String moduleCode = req.getModuleCode();
                String loginId = req.getLoginId();
                String businessUnit = req.getBusinessUnit();
                response = recordLockingService.unLockRecord(lockSN, moduleCode, loginId, businessUnit);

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
        try {
            if (aRequest != null && aRequest.validate()) {
                response = recordLockingService.getRecordLockStatus(aRequest.getLockSN(), aRequest.getModuleCode(), aRequest.getLoginId(), aRequest.getBusinessUnit(), false);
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
        try {
            if (aRequest != null && aRequest.validate()) {
                response = recordLockingService.getRecordLockStatusWithValue(aRequest.getLockSN(), aRequest.getModuleCode(), aRequest.getLoginId(), aRequest.getLockValue(), aRequest.getBusinessUnit(), false);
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
        try {
            response = recordLockingService.getRecordLockQueryResult(request);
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
        try {
            response = recordLockingService.saveOrUpdateRecordLock(request);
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
        try {
            response = recordLockingService.deleteRecordLock(request);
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
        try {
            response = recordLockingService.unlockRecordLocks(request);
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
        try {
            response = recordLockingService.performMassRecordLock(request);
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
        try {
            if (request != null && request.validate()) {
                response = recordLockingService.updateRecordLockWithNewSession(request);
                if(response.isSuccess()) {
                    pushNotificationService.publish(request.getModuleCode()+request.getLockSN()+request.getBusinessUnit(), response.getLockStatus());
                }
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
}
