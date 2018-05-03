/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqaservices.dto.AuditTrailRequestDTO;
import com.tiptech.tipqaservices.dto.AuditTrailResponseDTO;
import com.tiptech.tipqaservices.dto.CaListResponseDTO;
import com.tiptech.tipqaservices.service.AuditTrailService;
import static com.tiptech.tipqaweb.controller.CorrectiveActionController.logger;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "AuditTrailController")
public class AuditTrailController {
    
    final static Logger logger = LogManager.getLogger(AuditTrailController.class);

    @Autowired
    AuditTrailService auditTrailService;
    
    @RequestMapping(value = "/getAuditTrail", method = RequestMethod.PUT)
    public @ResponseBody
    AuditTrailResponseDTO getAuditTrail(@RequestBody AuditTrailRequestDTO req) {
        AuditTrailResponseDTO response = null;
        try {
            response = auditTrailService.getAuditTrailRecords(req.getModuleSn(), req.getModuleName(), req.getBusinessUnit());
        } catch (Exception e) {
            response = new AuditTrailResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
}
