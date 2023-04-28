// LINT_TAG 1C8E20A1BFCA3AA19D5C95B9EAF5208A5DE0948A41156C53316AB1886FFC447F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.SFSWorkListQueryRequestDTO;
import com.tiptech.tipqaservices.dto.SFSWorkListQueryResponseDTO;
import com.tiptech.tipqaservices.service.WOListService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author Dhaivat
 */
@RestController(value = "WOListController")
public class WOListController {
    
    
    final static Logger logger = LogManager.getLogger(com.tiptech.tipqaweb.controller.WOListController.class);
    
    @Autowired
    private WOListService woListService;
    
    @RequestMapping(value = "/sfs/worklistquery", method = RequestMethod.PUT)
    public SFSWorkListQueryResponseDTO worklistquery(@RequestBody SFSWorkListQueryRequestDTO request) {
        SFSWorkListQueryResponseDTO response  = null;
        //this end-point is being called from app.component
        try {
            if (request != null) {
            response = woListService.getWoList(request);
            }
        } catch (Exception e) {   
            logger.error(e.getMessage(), e);
            response = new SFSWorkListQueryResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;

    }
}
