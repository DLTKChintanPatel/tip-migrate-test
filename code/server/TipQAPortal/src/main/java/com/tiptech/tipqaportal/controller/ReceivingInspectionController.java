package com.tiptech.tipqaportal.controller;

import com.tiptech.tipqaservices.dto.ReceivingInspectionRequestDTO;
import com.tiptech.tipqadatamodel.dto.ReceivingInspectionDTO;
import com.tiptech.tipqaservices.service.ReceivingInspectionService;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.stereotype.Controller;

@Controller
public class ReceivingInspectionController {
    
    final static Logger logger = LogManager.getLogger(ReceivingInspectionController.class);
    
    @Autowired
    private ReceivingInspectionService receivingInspectionService;

    public ReceivingInspectionController() {
    }

    @RequestMapping(value = "/receivingInspection", method = RequestMethod.PUT)
    public @ResponseBody List<ReceivingInspectionDTO> receivingInspection(@RequestBody ReceivingInspectionRequestDTO req) {
        List<ReceivingInspectionDTO> resp = new ArrayList();
        try {
            resp = receivingInspectionService.getReceivingInspectionRecords(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            List<ReceivingInspectionDTO> response = new ArrayList();
            response.add(new ReceivingInspectionDTO());
            response.get(0).setMessage("Service failed due to unexpected exception.");
            return response;
        }
        return resp;
    }
}
