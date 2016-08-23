/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaportal.controller;

import com.tiptech.tipqadatamodel.domain.NcType;
import com.tiptech.tipqadatamodel.dto.PortalNonconformanceResponseDTO;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqaservices.dto.DefectCodeResponseDTO;
import com.tiptech.tipqaservices.dto.DefectLocationResponseDTO;
import com.tiptech.tipqaservices.dto.NcTypeRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceDTO;
import com.tiptech.tipqaservices.dto.NonconformanceGetRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceLinkedCreateRequestDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.SimpleCodeRequestDTO;
import com.tiptech.tipqaservices.service.NonconformanceService;
import com.tiptech.tipqaservices.service.RecordLockingService;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

/**
 *
 * @author lgh
 */

@Controller
public class NonconformanceController {
    
    final static Logger logger = LogManager.getLogger(NonconformanceController.class);
    
    @Autowired
    private NonconformanceService nonconformanceService;
        
    @RequestMapping(value = "/PortalNonconformances", method = RequestMethod.PUT)
    public @ResponseBody List<PortalNonconformanceResponseDTO> getPortalNonconformances(@RequestBody PortalRequestDTO req){
        try {
            return nonconformanceService.getPortalNonconformances(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            List<PortalNonconformanceResponseDTO> response = new ArrayList();
            response.add(new PortalNonconformanceResponseDTO());
            response.get(0).setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
}
