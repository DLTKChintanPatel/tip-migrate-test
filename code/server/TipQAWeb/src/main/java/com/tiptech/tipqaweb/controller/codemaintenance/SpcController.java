// LINT_TAG B97FCF15D653C16CBB0FE5E7F2AAD35B2A6A44EEDB3ABCFB88DE04C56BEC8C25
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller.codemaintenance;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.SpcSetupListRequestDTO;
import com.tiptech.tipqaservices.dto.SpcSetupListResponseDTO;
import com.tiptech.tipqaservices.dto.SpcSetupSaveRequestDTO;
import com.tiptech.tipqaservices.dto.SpcSetupSaveResponseDTO;
import com.tiptech.tipqaservices.service.SpcService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author rs
 */
@RestController(value = "SpcController")
public class SpcController {

    final static Logger logger = LogManager.getLogger(SpcController.class);

    @Autowired
    private SpcService spcService;

    @RequestMapping(value = "/spc/listSpcSetups", method = RequestMethod.PUT)
    public SpcSetupListResponseDTO listSpcSetups(@RequestBody SpcSetupListRequestDTO request) {
        SpcSetupListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = spcService.listSpcSetups(request);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SpcSetupListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/spc/saveSpcSetup", method = RequestMethod.PUT)
    public SpcSetupSaveResponseDTO saveSpcSetup(@RequestBody SpcSetupSaveRequestDTO request) {
        SpcSetupSaveResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = spcService.saveSpcSetup(request);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SpcSetupSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
