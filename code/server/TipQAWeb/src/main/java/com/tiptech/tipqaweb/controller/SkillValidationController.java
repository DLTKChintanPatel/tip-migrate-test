// LINT_TAG 4A772381DD2BB68104D4DDD4B74BDFC2A9DE60EA58C9A6E506C3796B43FAA6D8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;


import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CheckSkillLevelActiveResponseDTO;
import com.tiptech.tipqadatamodel.dto.CheckSkillLevelActiveRequestDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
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

import jakarta.servlet.http.HttpSession;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.util.Map;

/**
 *
 * @author rs
 */

@RestController(value = "SkillValidationController")
public class SkillValidationController {
    
    final static Logger logger = LogManager.getLogger(WorkDayController.class);
    
    @Autowired
    private SkillValidationService skillValidationService;

    @Autowired
    private HttpSession httpSession;
    
    @RequestMapping(value = "/skillValidation/getSkillLevelValidation", method = RequestMethod.PUT)
    public SkillLevelValidationResponseDTO getSkillLevelValidation(@RequestBody SkillLevelValidationRequestDTO request) {
        SkillLevelValidationResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGTCalibration231","IPfrmIpInspect4", "RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request.validate()) {
                    response = skillValidationService.getSkillLevelValidation(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        //this end-point is being called from transfer.component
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGTCalibration231","IPfrmIpInspect4", "RIfrmRIInspect2", "SNfrmSnTestInsp5", "SFEfrmSfeProcess822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null) {
                    response = skillValidationService.checkSkillOverride(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable th) {
            response = new GSkillLevelOverrideListResponseDTO();
            logger.error(th.getMessage(), th);
            response.setMessage(th.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/skillValidation/checkSkillLevelActive", method = RequestMethod.PUT)
    public CheckSkillLevelActiveResponseDTO checkSkillLevelActive(@RequestBody CheckSkillLevelActiveRequestDTO request) {
        CheckSkillLevelActiveResponseDTO response = new CheckSkillLevelActiveResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGTCalibration231","IPfrmIpInspect4", "RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    boolean isActive = skillValidationService.checkSkillLevelActive(
                            request.getSkillLevel(),
                            request.getBusinessUnit()
                    );
                    response.setIsActive(isActive);
                    response.setSkillLevel(request.getSkillLevel());

                    if (!isActive) {
                        response.setMessage("SKILL_LEVEL_ASSOCIATED_OPERATION_CODE_DELETED");
                    }
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            response.setMessage(th.getMessage());
        }
        return response;
    }

}
