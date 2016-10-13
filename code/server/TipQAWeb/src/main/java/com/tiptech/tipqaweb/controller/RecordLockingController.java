//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.RecordLockingRequestDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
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
    public RecordLockingResponseDTO lockRecord(@RequestBody RecordLockingRequestDTO req){
        try {
            Long lockSN = req.getLockSN();
            String moduleCode = req.getModuleCode();
            String loginId = req.getLoginId();
            String businessUnit = req.getBusinessUnit();
            RecordLockingResponseDTO recordLockingResponseDTO = recordLockingService.lockRecord(lockSN, moduleCode, loginId, businessUnit);
            return recordLockingResponseDTO;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            RecordLockingResponseDTO response = new RecordLockingResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
    @RequestMapping(value = "/unLockRecord", method = RequestMethod.PUT)
    public RecordLockingResponseDTO unLockRecord(@RequestBody RecordLockingRequestDTO req){
        try {
            Long lockSN = req.getLockSN();
            String moduleCode = req.getModuleCode();
            String loginId = req.getLoginId();
            String businessUnit = req.getBusinessUnit();
            RecordLockingResponseDTO recordLockingResponseDTO = recordLockingService.unLockRecord(lockSN, moduleCode, loginId, businessUnit);
            return recordLockingResponseDTO;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            RecordLockingResponseDTO response = new RecordLockingResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
}
