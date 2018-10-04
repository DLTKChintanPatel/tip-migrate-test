// LINT_TAG 9B0EC133842201CDD87CD00F693035D4C2326CFF753128C87BA7604D644643E0
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.RecordLockQueryRequestDTO;
import com.tiptech.tipqaservices.dto.RecordLockQueryResponseDTO;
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
    public RecordLockingResponseDTO lockRecord(@RequestBody RecordLockingRequestDTO req) {
        RecordLockingResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                Long lockSN = req.getLockSN();
                String moduleCode = req.getModuleCode();
                String loginId = req.getLoginId();
                String businessUnit = req.getBusinessUnit();
                response = recordLockingService.lockRecord(lockSN, moduleCode, loginId, businessUnit);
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
}
