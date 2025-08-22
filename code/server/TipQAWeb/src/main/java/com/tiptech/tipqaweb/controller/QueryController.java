// LINT_TAG C7D886E83190028A2068E1BE3C77442333455613DD54F38B55C821E480ADAFFA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.QueryDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.QueryDeleteResponseDTO;
import com.tiptech.tipqaservices.dto.QuerySaveRequestDTO;
import com.tiptech.tipqaservices.dto.QuerySaveResponseDTO;
import com.tiptech.tipqaservices.dto.QuerySetupRequestDTO;
import com.tiptech.tipqaservices.dto.QuerySetupResponseDTO;
import com.tiptech.tipqaservices.dto.QueryUserSavedRequestDTO;
import com.tiptech.tipqaservices.dto.QueryUserSavedResponseDTO;
import com.tiptech.tipqaservices.dto.SupervisedLoginIdsRequestDTO;
import com.tiptech.tipqaservices.dto.SupervisedLoginIdsResponseDTO;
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
            if (req != null && req.validate()) {
                response = queryService.getQuerySetup(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(),e);
            response = new QuerySetupResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "query/getUserSavedQueries", method = RequestMethod.PUT)
    public QueryUserSavedResponseDTO getUserSavedQueries(@RequestBody QueryUserSavedRequestDTO req) {
        //logger.debug("getUserSavedQueries/ queryType: " + req.getQueryType());
        QueryUserSavedResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = queryService.getUserSavedQueries(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new QueryUserSavedResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "query/saveUserQuery", method = RequestMethod.PUT)
    public QuerySaveResponseDTO saveUserQuery(@RequestBody QuerySaveRequestDTO req) {
        QuerySaveResponseDTO response = null;
        try {
            if (req != null) {
                response = queryService.saveUserQuery(req);
            }
        } catch (Exception e){
            logger.error(e.getMessage(),e);
            response = new QuerySaveResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "query/deleteUserQuery", method = RequestMethod.PUT)
    public QueryDeleteResponseDTO deleteUserQuery(@RequestBody QueryDeleteRequestDTO req) {
        QueryDeleteResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = queryService.deleteUserQuery(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(),e);
            response = new QueryDeleteResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "query/getSupervisedLoginIds", method = RequestMethod.PUT)
    public SupervisedLoginIdsResponseDTO getSupervisedLoginIds(@RequestBody SupervisedLoginIdsRequestDTO req) {
        SupervisedLoginIdsResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = queryService.getSupervisedLoginIds(req);
            } else {
                response = new SupervisedLoginIdsResponseDTO();
                response.setMessage("Invalid request parameters");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SupervisedLoginIdsResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
}
