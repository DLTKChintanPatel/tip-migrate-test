/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqaservices.dto.IpSetupListResponseDTO;
import com.tiptech.tipqaservices.service.IpGlobalParamsSetupService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author Dhaivat
 */

@RestController(value = "IpProductSetupController")
public class IpProductSetupController {
    final static Logger logger = LogManager.getLogger(IpProductSetupController.class);
    
    @Autowired
    private IpGlobalParamsSetupService ipGlobalParamsSetupService;
    
    @RequestMapping(value = "/ipsetup/getIpSetupHistoryList", method = RequestMethod.PUT)
    public @ResponseBody IpSetupListResponseDTO getIpSetupHistoryList(@RequestBody BaseRequestDTO req){
        IpSetupListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                return ipGlobalParamsSetupService.getIpSetupList( req );
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new IpSetupListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
}
