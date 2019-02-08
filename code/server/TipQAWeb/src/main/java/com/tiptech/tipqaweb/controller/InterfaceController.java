// LINT_TAG 7175E783FFF220E5F94C48B4190013C69291BC4CAC63098279BA4EF938C31E5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.InterfaceProfileListResponseDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileRequestDTO;
import com.tiptech.tipqaservices.service.InterfaceService;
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
 * @author mob
 */
@RestController(value = "InterfaceController")
public class InterfaceController {
    
    final static Logger logger = LogManager.getLogger(InterfaceController.class);
    
    @Autowired
    private InterfaceService interfaceService;

    @RequestMapping(value = "/interface/getProfiles", method = RequestMethod.PUT)
    public @ResponseBody
    InterfaceProfileListResponseDTO getInterfaceProfiles(@RequestBody InterfaceProfileRequestDTO request) {
        InterfaceProfileListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = interfaceService.getInterfaceProfiles(request.getBusinessUnit());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new InterfaceProfileListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }


}
