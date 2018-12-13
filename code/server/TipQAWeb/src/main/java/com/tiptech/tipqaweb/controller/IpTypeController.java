// LINT_TAG 338F3799B9ECCF81C8FED0B282458B110F624652114BFE86EA04396879BFCE5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.InspectTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.IpTypeBaseRequestDTO;
import com.tiptech.tipqaservices.dto.IpTypeSaveDeleteRequestDTO;
import com.tiptech.tipqaservices.service.IpTypeService;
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

@RestController(value = "IpTypeController")
public class IpTypeController {
    
    final static Logger logger = LogManager.getLogger(IpTypeController.class);
    
    @Autowired
    private IpTypeService ipTypeService;
    
    @RequestMapping(value = "/ip/saveIpdateDeleteIpType", method = RequestMethod.PUT)
    public @ResponseBody
    IpTypeSaveDeleteRequestDTO saveIpdateDeleteIpTypeRecord(@RequestBody IpTypeSaveDeleteRequestDTO aRequest) {
        IpTypeSaveDeleteRequestDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = ipTypeService.saveDeleteRiCommonCriteria(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new IpTypeSaveDeleteRequestDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/ip/getIpTypeHistoryList", method = RequestMethod.PUT)
    public @ResponseBody
    InspectTypeListResponseDTO getIpTypeHistoryList(@RequestBody IpTypeBaseRequestDTO aRequest) {
        InspectTypeListResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = ipTypeService.getIpTypeHistoryList(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new InspectTypeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
}
