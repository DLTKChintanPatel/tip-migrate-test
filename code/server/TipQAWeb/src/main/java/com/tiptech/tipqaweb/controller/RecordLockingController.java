// LINT_TAG AA41BA3FD51B86486B60811F34E1F5AE57F0D86DBD7AD8AAB6B404CB3B573B25
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.MassRecordLockRequestDTO;
import com.tiptech.tipqaservices.dto.RecordLockQueryRequestDTO;
import com.tiptech.tipqaservices.dto.RecordLockQueryResponseDTO;
import com.tiptech.tipqaservices.dto.RecordLockingRequestDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.SaveRecordLockRequestDTO;
import com.tiptech.tipqaservices.dto.SaveRecordLockResponseDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.dto.UnlockRecordLockRequestDTO;
import com.tiptech.tipqaservices.service.RecordLockingService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "RecordLockingController")
public class RecordLockingController {

    final static Logger logger = LogManager.getLogger(RecordLockingController.class);

    @Autowired
    RecordLockingService recordLockingService;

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
}
