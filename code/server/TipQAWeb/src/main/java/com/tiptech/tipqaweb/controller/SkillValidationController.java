// LINT_TAG A9C81F0C2BD3B8E2F36F30FFD74195643BC681AF2C20D32166086776D7804F60
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.SkillLevelValidationRequestDTO;
import com.tiptech.tipqadatamodel.dto.SkillLevelValidationResponseDTO;
import com.tiptech.tipqaservices.service.SkillValidationService;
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

@RestController(value = "SkillValidationController")
public class SkillValidationController {
    
    final static Logger logger = LogManager.getLogger(WorkDayController.class);
    
    @Autowired
    private SkillValidationService skillValidationService;
    
    @RequestMapping(value = "/skillValidation/getSkillLevelValidation", method = RequestMethod.PUT)
    public SkillLevelValidationResponseDTO getSkillLevelValidation(@RequestBody SkillLevelValidationRequestDTO request) {
        SkillLevelValidationResponseDTO response = null;
        try {
            if (request.validate()) {
                response = skillValidationService.getSkillLevelValidation(request);
            }
        } catch (Throwable th) {
            response = new SkillLevelValidationResponseDTO();
            logger.error(th.getMessage(), th);
            response.setMessage(th.getMessage());
        }
        return response;
    }
}
