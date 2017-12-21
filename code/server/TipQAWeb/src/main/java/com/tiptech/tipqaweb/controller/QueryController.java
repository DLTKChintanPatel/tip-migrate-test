/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.QuerySetupRequestDTO;
import com.tiptech.tipqaservices.dto.QuerySetupResponseDTO;
import com.tiptech.tipqaservices.service.QueryService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author Paul
 */

@RestController(value = "QueryController")
public class QueryController {
    
    final static Logger logger = LogManager.getLogger(QueryController.class);
    
    @Autowired
    private QueryService queryService;
    
    public QueryController() { 
    }
    
    @RequestMapping(value = "query/getQuerySetup", method = RequestMethod.PUT)
    public QuerySetupResponseDTO getQuerySetup(@RequestBody QuerySetupRequestDTO req) {
        QuerySetupResponseDTO response = null;
        try {
            response = queryService.getQuerySetup(req);
        } catch (Exception e){
            System.out.println(req.toString());
            logger.error(e.getMessage(),e);
            response = new QuerySetupResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }
    
    
}
