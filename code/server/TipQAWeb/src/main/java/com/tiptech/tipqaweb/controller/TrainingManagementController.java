// LINT_TAG 2C5A7AB3797923C3942AE0D06CC8BC0CC595B2A1BAB16B929A63B91670A3EBF0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.FindFormSkillLevelRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelToSkillRelationQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.SaveClassSchedulingRequestDTO;
import com.tiptech.tipqadatamodel.dto.SkillRelationRecordsListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SkillsTestResultsResponseDTO;
import com.tiptech.tipqadatamodel.dto.TmClassListRequestDTO;
import com.tiptech.tipqadatamodel.dto.TmClassListResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.EmployeeToSkillRelationHistoryResponseDTO;
import com.tiptech.tipqaservices.dto.GetSkillTrainingGridDataResponseDTO;
import com.tiptech.tipqaservices.dto.InspSkillLevelQueryRequestDTO;
import com.tiptech.tipqaservices.dto.InspectionSkillLevelResponseDTO;
import com.tiptech.tipqaservices.dto.PersonnelToSkillRelationQueryRequestDTO;
import com.tiptech.tipqaservices.dto.PersonnelToSkillRelationSaveUpdateDelRequestDTO;
import com.tiptech.tipqaservices.dto.SkillLevelHistoryResponseDTO;
import com.tiptech.tipqaservices.dto.SkillRelationListByPersonnelCommonRequestDTO;
import com.tiptech.tipqaservices.dto.TmSkillLevelSaveUpdateDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.TmEscalationRequestDTO;
import com.tiptech.tipqaservices.dto.TmEscalationResponseDTO;
import com.tiptech.tipqaservices.dto.TmEscalationUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.TmPwAdminResponseDTO;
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
            if (aRequest != null && aRequest.validate()) {
                response = trainingManagementService.getInspSkillLevelQueryResult(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new InspectionSkillLevelResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/tm/getSkillTrainingGridData", method = RequestMethod.PUT)
    public @ResponseBody
    GetSkillTrainingGridDataResponseDTO getSkillTrainingGridData(@RequestBody FindFormSkillLevelRequestDTO aRequest) {
        GetSkillTrainingGridDataResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = trainingManagementService.getSkillTrainingGridData(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetSkillTrainingGridDataResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/tm/saveUpdateDeleteTmSkillLevel", method = RequestMethod.PUT)
    public @ResponseBody
    TmSkillLevelSaveUpdateDeleteRequestDTO saveUpdateDeleteTmSkillLevel(@RequestBody TmSkillLevelSaveUpdateDeleteRequestDTO aRequest) {
        TmSkillLevelSaveUpdateDeleteRequestDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = trainingManagementService.saveUpdateDeleteTmSkillLevel(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TmSkillLevelSaveUpdateDeleteRequestDTO();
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
    
    @RequestMapping(value = "/tm/saveOrUpdateClassScheduling", method = RequestMethod.PUT)
    public TmClassListResponseDTO saveOrUpdateLocationCode(@RequestBody SaveClassSchedulingRequestDTO request) {
        TmClassListResponseDTO response = null;
        try {
            response = trainingManagementService.saveOrUpdateClassScheduling(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TmClassListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/tm/getTmEscalationList", method = RequestMethod.PUT)
    public TmEscalationResponseDTO getTmEscalationList(@RequestBody TmEscalationRequestDTO request) {
        TmEscalationResponseDTO response = null;
        try{
            if(request != null && request.validate()) {
                response = trainingManagementService.getTmEscalationList(request);
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new TmEscalationResponseDTO();
            response.setMessage(e.getMessage());;
        }
        return response;
    }
    
    @RequestMapping(value = "/tm/updateTmEscalation", method = RequestMethod.PUT)
    public BaseDTO updateTmEscalation(@RequestBody TmEscalationUpdateRequestDTO request) {
        BaseDTO response = new BaseDTO();
        try{
            if(request != null && request.validate()) {
                trainingManagementService.updateTmEscalation(request);
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/tm/getPersonnelToSkillRelQueryResult", method = RequestMethod.PUT)
    public @ResponseBody
    PersonnelToSkillRelationQueryResponseDTO getPersonnelToSkillRelQueryResult(@RequestBody PersonnelToSkillRelationQueryRequestDTO aRequest) {
        PersonnelToSkillRelationQueryResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = trainingManagementService.getPersonnelToSkillRaltionQueryResult(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new PersonnelToSkillRelationQueryResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/tm/getSkillLevelHistoryList", method = RequestMethod.PUT)
    public @ResponseBody
    SkillLevelHistoryResponseDTO getSkillLevelHistoryList(@RequestBody FindFormSkillLevelRequestDTO aRequest) {
        SkillLevelHistoryResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = trainingManagementService.getSkillLevelHistoryList(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SkillLevelHistoryResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/tm/getSkillLevelListByPersonnel", method = RequestMethod.PUT)
    public @ResponseBody
    SkillRelationRecordsListResponseDTO getSkillLevelListByPersonnel(@RequestBody SkillRelationListByPersonnelCommonRequestDTO aRequest) {
        SkillRelationRecordsListResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = trainingManagementService.getSkillLevelListByPersonnel(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SkillRelationRecordsListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/tm/saveUpdateDeletePersonnelToSkillRel", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO saveOrDeletePersonnelToSkillRelRecords(@RequestBody PersonnelToSkillRelationSaveUpdateDelRequestDTO aRequest) {
        BaseDTO response = null;
        try {
//            if (aRequest != null && aRequest.validate()) {
                response = trainingManagementService.saveOrDeletePersonnelToSkillRelRecords(aRequest);
//            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/tm/getSkillToEmpTestList", method = RequestMethod.PUT)
    public @ResponseBody
    SkillsTestResultsResponseDTO getSkillToEmpTestListData(@RequestBody SkillRelationListByPersonnelCommonRequestDTO aRequest) {
        SkillsTestResultsResponseDTO response = null;
        try {
//            if (aRequest != null && aRequest.validate()) {
                response = trainingManagementService.getSkillToEmpTestList(aRequest);
//            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SkillsTestResultsResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/tm/tmPwadmin", method = RequestMethod.PUT)
    public @ResponseBody
    TmPwAdminResponseDTO getSkillToEmpTestListData(@RequestBody BaseRequestDTO aRequest) {
        TmPwAdminResponseDTO response = null;
        try {
//            if (aRequest != null && aRequest.validate()) {
                response = trainingManagementService.getTmPwadmin(aRequest);
//            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TmPwAdminResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/tm/tmEmptToSkillHistoryList", method = RequestMethod.PUT)
    public @ResponseBody
    EmployeeToSkillRelationHistoryResponseDTO getTmEmptToSkillHistoryList(@RequestBody SkillRelationListByPersonnelCommonRequestDTO aRequest) {
        EmployeeToSkillRelationHistoryResponseDTO response = null;
        try {
//            if (aRequest != null && aRequest.validate()) {
                response = trainingManagementService.getSkillLevelListByPersonnelHistory(aRequest);
//            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new EmployeeToSkillRelationHistoryResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
}


