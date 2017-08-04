/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.NcSQMListRequestDTO;
import com.tiptech.tipqaservices.dto.NcSQMListResponseDTO;
import com.tiptech.tipqaservices.service.NonconformanceService;
import com.tiptech.tipqaservices.service.RecordLockingService;
import com.tiptech.tipqaservices.service.UserService;
import javax.servlet.ServletContext;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;

/**
 *
 * @author Dhaivat
 */
@Controller(value = "NonconformanceSQMController")
public class NonconformanceSQMController {
    
    final static Logger logger = LogManager.getLogger(NonconformanceSQMController.class);
    
    @Autowired
    private NonconformanceService nonconformanceService;
    
    
    @RequestMapping(value = "/sqm/nc/getNonconformanceList", method = RequestMethod.PUT)
    public NcSQMListResponseDTO getNonconformanceSQMList(@RequestBody NcSQMListRequestDTO request) {
        NcSQMListResponseDTO response = null;
        try {
            response = nonconformanceService.getNonconformanceSQMList(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NcSQMListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
