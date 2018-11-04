// LINT_TAG 75A745C1A36E7ED3577D405AE86F88701B315BBDAC0B9565FB6237ED987BC2AA
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.RIIdentificationRecordDTO;
import com.tiptech.tipqaservices.dto.RICriteriaListResponseDTO;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;
import com.tiptech.tipqaservices.dto.RIListResponseDTO;
import com.tiptech.tipqaservices.service.ReceivingInspectionService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;

@RestController(value = "ReceivingInspectionController")
public class ReceivingInspectionController {
    
    final static Logger logger = LogManager.getLogger(ReceivingInspectionController.class);
    
    @Autowired
    private ReceivingInspectionService receivingInspectionService;
    
    @RequestMapping(value = "/Ri/queryRIList", method = RequestMethod.PUT)
    public RIListResponseDTO queryRiList(@RequestBody QueryRequestDTO req) {
        RIListResponseDTO response = null;
        try {
            if (true || (req != null && req.validate())) {
                response = receivingInspectionService.queryRiList(req);
            }
        } catch (Throwable e) {
            response = new RIListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/Ri/queryRiIdentificationRecord", method = RequestMethod.PUT)
    public RIIdentificationRecordDTO queryRiIdentificationRecord(@RequestBody QueryRequestDTO req) { // QueryRequestDTO should be replaced with original request dto !!!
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
    
    @RequestMapping(value = "/Ri/getRiCriteriaList", method = RequestMethod.PUT)
    public RICriteriaListResponseDTO getRiCriteriaList(@RequestBody QueryRequestDTO req) { // QueryRequestDTO should be replaced with original request dto !!!!
        RICriteriaListResponseDTO response = null;
        try {
            if (true || (req != null && req.validate())) {
                response = null;
            }
        } catch (Exception e) {
            response = new RICriteriaListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    
}
