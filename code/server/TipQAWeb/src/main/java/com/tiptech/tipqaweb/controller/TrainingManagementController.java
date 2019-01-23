// LINT_TAG C945F04A03B07FCF8984988A0D1DF2FEE066E2E1C6535D60FB6C4F114E5CADF6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.TmClassListRequestDTO;
import com.tiptech.tipqadatamodel.dto.TmClassListResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.InspSkillLevelQueryRequestDTO;
import com.tiptech.tipqaservices.dto.InspectionSkillLevelResponseDTO;
import com.tiptech.tipqaservices.service.TrainingManagementService;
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

@RestController(value = "TrainingManagementController")
public class TrainingManagementController {
    final static Logger logger = LogManager.getLogger(TrainingManagementController.class);
    
    @Autowired
    private TrainingManagementService trainingManagementService;
    
    @RequestMapping(value = "/tm/getTmSkillLevelQueryResult", method = RequestMethod.PUT)
    public @ResponseBody
    InspectionSkillLevelResponseDTO getRiCommonCriteriaQueryResult(@RequestBody InspSkillLevelQueryRequestDTO aRequest) {
        InspectionSkillLevelResponseDTO response = null;
        try {
//            if (aRequest != null && aRequest.validate()) {
                response = trainingManagementService.getInspSkillLevelQueryResult(aRequest);
//            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new InspectionSkillLevelResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/tm/getTmClassSchedulingList", method = RequestMethod.PUT)
    public TmClassListResponseDTO getTmClassSchedulingList(@RequestBody TmClassListRequestDTO request) {
        TmClassListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = trainingManagementService.getTmClassSchedulingList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TmClassListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
}
