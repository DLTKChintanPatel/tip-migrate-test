// LINT_TAG 4A772381DD2BB68104D4DDD4B74BDFC2A9DE60EA58C9A6E506C3796B43FAA6D8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SkillLevelValidationRequestDTO;
import com.tiptech.tipqadatamodel.dto.SkillLevelValidationResponseDTO;
import com.tiptech.tipqaservices.dto.GSkillLevelOverrideListResponseDTO;
import com.tiptech.tipqaservices.dto.SkillLevelOverrideDTO;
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
    
    
    @RequestMapping(value = "/saveSkillOverride", method = RequestMethod.PUT)
    public BaseDTO saveSkillOverride(@RequestBody SkillLevelOverrideDTO request) {
        BaseDTO response = null;
        try {
            if (request.validate()) {
                response = skillValidationService.saveSkillOverride(request);
            }
        } catch (Throwable th) {
            response = new BaseDTO();
            logger.error(th.getMessage(), th);
            response.setMessage(th.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/skillValidation/checkSkillOverride", method = RequestMethod.PUT)
    public GSkillLevelOverrideListResponseDTO checkSkillOverride(@RequestBody SkillLevelOverrideDTO request) {
        GSkillLevelOverrideListResponseDTO response = null;
        try {
            if (request != null) {
                response = skillValidationService.checkSkillOverride(request);
            }
        } catch (Throwable th) {
            response = new GSkillLevelOverrideListResponseDTO();
            logger.error(th.getMessage(), th);
            response.setMessage(th.getMessage());
        }
        return response;
    }

}
