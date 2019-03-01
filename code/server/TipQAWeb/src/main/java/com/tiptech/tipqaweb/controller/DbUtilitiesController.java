// LINT_TAG FEF0A4DDF1D7B547C4FDDA14AAA1268DA91A65271700082B5F060787A746B0F7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.DbUtilitiesDbInfoDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.service.DbUtilitiesService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.stereotype.Controller;

/**
 *
 * @author mwi
 */
@Controller(value = "DbUtilitiesController")
public class DbUtilitiesController {
    final static Logger logger = LogManager.getLogger(DbUtilitiesController.class);

    @Autowired
    private DbUtilitiesService dbUtilitiesService;
    
    @RequestMapping(value = "getDbInfo", method = RequestMethod.PUT)
    public DbUtilitiesDbInfoDTO getDbInfo() {
        DbUtilitiesDbInfoDTO response = null;
        try {
            response = dbUtilitiesService.getDbInfo();
        } catch (Throwable th) {
            logger.error("Exception Occured : " + th.getMessage(), th);
            response = new DbUtilitiesDbInfoDTO();
            response.setMessage(th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
}
