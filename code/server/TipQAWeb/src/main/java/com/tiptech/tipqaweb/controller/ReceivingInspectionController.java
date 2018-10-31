// LINT_TAG 51435618F80E059C7F5DF8320ED72C36C0560DAB3A549CA33B762382F821F465
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.RIIdentificationRecordDTO;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;
import com.tiptech.tipqaservices.dto.RIListResponseDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

@RestController(value = "ReceivingInspectionController")
public class ReceivingInspectionController {
    
    final static Logger logger = LogManager.getLogger(ReceivingInspectionController.class);
    
    @RequestMapping(value = "/Ri/queryRIList", method = RequestMethod.PUT)
    public RIListResponseDTO queryRiList(@RequestBody QueryRequestDTO req) {
        RIListResponseDTO response = null;
        try {
            if (true || (req != null && req.validate())) {
                response = null;
            }
        } catch (Exception e) {
            response = new RIListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/Ri/queryRiIdentificationRecord", method = RequestMethod.PUT)
    public RIIdentificationRecordDTO queryRiIdentificationRecord(@RequestBody QueryRequestDTO req) {
        RIIdentificationRecordDTO response = null;
        try {
            if (true || (req != null && req.validate())) {
                response = null;
            }
        } catch (Exception e) {
            response = new RIIdentificationRecordDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    
}
