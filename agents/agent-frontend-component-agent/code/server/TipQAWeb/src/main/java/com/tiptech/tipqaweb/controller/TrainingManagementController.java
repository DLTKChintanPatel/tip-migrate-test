// LINT_TAG 91049D4C81C1559C6F85B81E44CBF90D3C59D36ECD6F65D3167AD3B895BAC5E1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.FindFormSkillLevelRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.ExpiredSkillPersonnelIdResponseDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelToSkillRelationQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveClassSchedulingRequestDTO;
import com.tiptech.tipqadatamodel.dto.SkillLevelListByLogInIdRequestDTO;
import com.tiptech.tipqadatamodel.dto.SkillLevelListByLoginIdResponseDTO;
import com.tiptech.tipqadatamodel.dto.SkillRelationRecordsListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SkillsTestResultsResponseDTO;
import com.tiptech.tipqadatamodel.dto.TmClassHistRequestDTO;
import com.tiptech.tipqadatamodel.dto.TmClassHistResponseDTO;
import com.tiptech.tipqadatamodel.dto.TmClassListRequestDTO;
import com.tiptech.tipqadatamodel.dto.TmClassListResponseDTO;
import com.tiptech.tipqadatamodel.dto.TmParametersRequestDTO;
import com.tiptech.tipqadatamodel.dto.TmParametersResponseDTO;
import com.tiptech.tipqadatamodel.dto.TmPersonnelJobListDTO;
import com.tiptech.tipqadatamodel.dto.TmPersonnelMasterQueryListRequestDTO;
import com.tiptech.tipqadatamodel.dto.TmPersonnelMasterQueryListResponseDTO;
import com.tiptech.tipqadatamodel.dto.TmPersonnelMasterSaveUpdateDTO;
import com.tiptech.tipqadatamodel.dto.TmSkillsReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelToDeptNumRequestDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelToDeptNumResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.EmployeeToSkillRelationHistoryResponseDTO;
import com.tiptech.tipqaservices.dto.GetSkillTrainingGridDataResponseDTO;
import com.tiptech.tipqaservices.dto.GetJobCodeToSkillRelRequestDTO;
import com.tiptech.tipqaservices.dto.GetJobCodeToSkillRelResponseDTO;
import com.tiptech.tipqaservices.dto.GetTmJobCodeListRequestDTO;
import com.tiptech.tipqaservices.dto.GetTmJobCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.InspSkillLevelQueryRequestDTO;
import com.tiptech.tipqaservices.dto.InspectionSkillLevelResponseDTO;
import com.tiptech.tipqaservices.dto.PersonnelIdWithExpiredSkillRequestDTO;
import com.tiptech.tipqaservices.dto.PersonnelToSkillRelationQueryRequestDTO;
import com.tiptech.tipqaservices.dto.PersonnelToSkillRelationSaveUpdateDelRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.SkillLevelHistoryResponseDTO;
import com.tiptech.tipqaservices.dto.SkillRelationListByPersonnelCommonRequestDTO;
import com.tiptech.tipqaservices.dto.TmCourseTemplateResponseDTO;
import com.tiptech.tipqaservices.dto.TmSkillLevelSaveUpdateDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.TmEscalationRequestDTO;
import com.tiptech.tipqaservices.dto.TmEscalationResponseDTO;
import com.tiptech.tipqaservices.dto.TmEscalationUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.TmPwAdminResponseDTO;
import com.tiptech.tipqaservices.dto.SaveJobCodeToSkillRelRequestDTO;
import com.tiptech.tipqaservices.dto.TmCourseTemplateSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.TmCourseTemplateSaveUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.TmPersonnelMasterAuditRequestDTO;
import com.tiptech.tipqaservices.dto.TmPersonnelMasterAuditResponseDTO;
import com.tiptech.tipqaservices.dto.UpdatePersonnelToSkillRecordsRequestDTO;
import com.tiptech.tipqaservices.dto.UpdatePersonnelToSkillRecordsResponseDTO;
import com.tiptech.tipqaservices.service.TrainingManagementReportService;
import com.tiptech.tipqaservices.service.TrainingManagementService;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
/**
 *
 * @author Dhaivat
 */

@RestController(value = "TrainingManagementController")
public class TrainingManagementController {
    final static Logger logger = LogManager.getLogger(TrainingManagementController.class);
    
    @Autowired
    private TrainingManagementService trainingManagementService;

    @Autowired
    private TrainingManagementReportService trainingManagementReportService;

    @Autowired
    private HttpSession httpSession;
    
    @RequestMapping(value = "/tm/getTmSkillLevelQueryResult", method = RequestMethod.PUT)
    public @ResponseBody
    InspectionSkillLevelResponseDTO getRiCommonCriteriaQueryResult(@RequestBody InspSkillLevelQueryRequestDTO aRequest) {
        InspectionSkillLevelResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmGInspSkillLevel571"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = trainingManagementService.getInspSkillLevelQueryResult(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new InspectionSkillLevelResponseDTO();
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/tm/getSkillTrainingGridData", method = RequestMethod.PUT)
    public @ResponseBody
    GetSkillTrainingGridDataResponseDTO getSkillTrainingGridData(@RequestBody FindFormSkillLevelRequestDTO aRequest) {
        GetSkillTrainingGridDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmGInspSkillLevel571"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = trainingManagementService.getSkillTrainingGridData(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmGInspSkillLevel571"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = trainingManagementService.saveUpdateDeleteTmSkillLevel(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TmSkillLevelSaveUpdateDeleteRequestDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/tm/queryClassSchedule", method = RequestMethod.PUT)
    public TmClassListResponseDTO queryClassSchedule(@RequestBody QueryRequestDTO request) {
        TmClassListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTMClassSchedule571"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = trainingManagementService.queryClassSchedule(request);
                } else if (request == null) {
                    response = new TmClassListResponseDTO();
                    response.setMessage("No request body received.");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new TmClassListResponseDTO();
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/tm/getPersonnelIdDeptNum", method = RequestMethod.PUT)
    public PersonnelToDeptNumResponseDTO getPersonnelIdDeptNum(@RequestBody PersonnelToDeptNumRequestDTO request) {
        PersonnelToDeptNumResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTMClassSchedule571"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = trainingManagementService.getDeptNumByPersonnelId(request);
                } else if (request == null) {
                    response = new PersonnelToDeptNumResponseDTO();
                    response.setMessage("No request body received.");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new PersonnelToDeptNumResponseDTO();
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/tm/getTmClassSchedulingList", method = RequestMethod.PUT)
    public TmClassListResponseDTO getTmClassSchedulingList(@RequestBody TmClassListRequestDTO request) {
        TmClassListResponseDTO response = null;
        //this end-point is not being called from front-end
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

    @RequestMapping(value = "/tm/getTmTrainingClassHist", method = RequestMethod.PUT)
    public TmClassHistResponseDTO getTmTrainingClassHist(@RequestBody TmClassHistRequestDTO request) {
        TmClassHistResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTMClassSchedule571"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = trainingManagementService.getTmTrainingClassHist(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TmClassHistResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/tm/saveOrUpdateClassScheduling", method = RequestMethod.PUT)
    public TmClassListResponseDTO saveOrUpdateLocationCode(@RequestBody SaveClassSchedulingRequestDTO request) {
        TmClassListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTMClassSchedule571"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = trainingManagementService.saveOrUpdateClassScheduling(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTmEscalation598"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = trainingManagementService.getTmEscalationList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTmEscalation598"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    trainingManagementService.updateTmEscalation(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "tm/queryPersonnelToSkillRel", method = RequestMethod.PUT)
    public @ResponseBody
    PersonnelToSkillRelationQueryResponseDTO queryPersonnelToSkillRel(@RequestBody QueryRequestDTO req) {
        PersonnelToSkillRelationQueryResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmGEmpToInspSkills571"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = trainingManagementService.queryPersonnelToSkillRel(req);
                } else {
                    response = new PersonnelToSkillRelationQueryResponseDTO();
                    response.setMessage("No request data received");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new PersonnelToSkillRelationQueryResponseDTO();
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/tm/getPersonnelToSkillRelQueryResult", method = RequestMethod.PUT)
    public @ResponseBody
    PersonnelToSkillRelationQueryResponseDTO getPersonnelToSkillRelQueryResult(@RequestBody PersonnelToSkillRelationQueryRequestDTO aRequest) {
        PersonnelToSkillRelationQueryResponseDTO response = null;
        //this end-point is not being called from front-end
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmGInspSkillLevel571"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = trainingManagementService.getSkillLevelHistoryList(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmGEmpToInspSkills571"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = trainingManagementService.getSkillLevelListByPersonnel(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmGEmpToInspSkills571"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
//            if (aRequest != null && aRequest.validate()) {
                response = trainingManagementService.saveOrDeletePersonnelToSkillRelRecords(aRequest);
//            }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmGEmpToInspSkills571"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
//            if (aRequest != null && aRequest.validate()) {
                response = trainingManagementService.getSkillToEmpTestList(aRequest);
//            }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmGMotd326", "TMfrmTMClassSchedule571", "TMfrmTMPersonnelMaster571", "TMfrmGEmpToInspSkills571", "TMfrmTMSkillExpirationRPT573",
        "TMfrmTMSkillLevelByEmpRpt573", "TMfrmTMSkillLevelByEmpRpt573", "TMfrmTMSkillExpirationRPT573"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
//            if (aRequest != null && aRequest.validate()) {
                response = trainingManagementService.getTmPwadmin(aRequest);
//            }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmGEmpToInspSkills571"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
//            if (aRequest != null && aRequest.validate()) {
                response = trainingManagementService.getSkillLevelListByPersonnelHistory(aRequest);
//            }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new EmployeeToSkillRelationHistoryResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/tm/getTmJobCodeList", method = RequestMethod.PUT)
    public GetTmJobCodeListResponseDTO getTmJobCodeList(@RequestBody GetTmJobCodeListRequestDTO request) {
        GetTmJobCodeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTMJobToSkills598", "TMfrmTMPersonnelMaster571"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = trainingManagementService.getTmJobCodeList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetTmJobCodeListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/tm/getTmJobCodeToSkillRelationList", method = RequestMethod.PUT)
    public GetJobCodeToSkillRelResponseDTO getTmJobCodeToSkillRelationList(@RequestBody GetJobCodeToSkillRelRequestDTO request) {
        GetJobCodeToSkillRelResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTMJobToSkills598"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = trainingManagementService.getTmJobCodeToSkillRelationList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetJobCodeToSkillRelResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/tm/updateSaveTmJobCodeToSkillRelation", method = RequestMethod.PUT)
    public GetJobCodeToSkillRelResponseDTO updateSaveTmJobCodeToSkillRelation(@RequestBody SaveJobCodeToSkillRelRequestDTO request) {
        GetJobCodeToSkillRelResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTMJobToSkills598"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = trainingManagementService.updateSaveTmJobCodeToSkillRelation(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetJobCodeToSkillRelResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "tm/queryCourseTemplate", method = RequestMethod.PUT)
    public TmCourseTemplateResponseDTO queryCourseTemplate(@RequestBody QueryRequestDTO req) {
        TmCourseTemplateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTMCourseTemplate598"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = trainingManagementService.queryCourseTemplate(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Throwable e) {
            logger.error(e.getMessage(), e);
            response = new TmCourseTemplateResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/tm/saveUpdateTmCourseTemplate", method = RequestMethod.PUT)
    public TmCourseTemplateSaveUpdateResponseDTO saveUpdateTmCourseTemplate(@RequestBody TmCourseTemplateSaveUpdateRequestDTO request) {
        TmCourseTemplateSaveUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTMCourseTemplate598"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = trainingManagementService.saveUpdateTmCourseTemplate(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TmCourseTemplateSaveUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/tm/getTmPersonnelMasterQueryList", method = RequestMethod.PUT)
    public TmPersonnelMasterQueryListResponseDTO getTmPersonnelMasterQueryList(@RequestBody TmPersonnelMasterQueryListRequestDTO request) {
        TmPersonnelMasterQueryListResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            //if (request != null && request.validate()) {
                response = trainingManagementService.getPersonnelMasterQueryResultList(request);
            //}
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TmPersonnelMasterQueryListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/tm/saveOrUpdatePersonnelJobCode", method = RequestMethod.PUT)
    public TmPersonnelJobListDTO saveOrUpdatePersonnelJobCode(@RequestBody TmPersonnelJobListDTO request) {
        TmPersonnelJobListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTMPersonnelMaster571"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = trainingManagementService.saveOrUpdatePersonnelJobCode(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TmPersonnelJobListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/tm/saveOrUpdatePersonnelMaster", method = RequestMethod.PUT)
    public TmPersonnelMasterSaveUpdateDTO saveOrUpdatePersonnelMaster(@RequestBody TmPersonnelMasterSaveUpdateDTO request) {
        TmPersonnelMasterSaveUpdateDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTMPersonnelMaster571"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = trainingManagementService.saveOrUpdatePersonnelMaster(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TmPersonnelMasterSaveUpdateDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/tm/queryPersonnelMaster", method = RequestMethod.PUT)
    public TmPersonnelMasterQueryListResponseDTO queryPersonnelMaster(@RequestBody QueryRequestDTO req) {
        TmPersonnelMasterQueryListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTMPersonnelMaster571"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = trainingManagementService.queryPersonnelMaster(req);
                } else {
                    response = new TmPersonnelMasterQueryListResponseDTO();
                    response.setMessage("No request data received");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new TmPersonnelMasterQueryListResponseDTO();
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/tm/updatePersonnelToSkillFromWhenChangingLoginId", method = RequestMethod.PUT)
    public BaseDTO updatePersonnelToSkillFromWhenChangingLoginId(@RequestBody SkillRelationListByPersonnelCommonRequestDTO req) {
        BaseDTO response = null;
        //this end-point is being called from tip-personnel-to-skill-rel-prompt component
        try {
            if (req != null && req.validate()) {
                response = trainingManagementService.updatePersonnelToSkillFromWhenChangingLoginId(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/tm/getSkillLevelListByPersonnelAndLoginId", method = RequestMethod.PUT)
    public SkillRelationRecordsListResponseDTO getSkillLevelListByPersonnelAndLoginId(@RequestBody SkillRelationListByPersonnelCommonRequestDTO req) {
        SkillRelationRecordsListResponseDTO response = null;
        //this end-point is being called from tip-personnel-to-skill-rel-prompt component
        try {
            if (req != null && req.validate()) {
                response = trainingManagementService.getSkillLevelListByPersonnelAndLoginId(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new SkillRelationRecordsListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/tm/getTmPersonnelMasterHistory", method = RequestMethod.PUT)
    public TmPersonnelMasterAuditResponseDTO saveOrUpdatePersonnelMaster(@RequestBody TmPersonnelMasterAuditRequestDTO request) {
        TmPersonnelMasterAuditResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTMPersonnelMaster571"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = trainingManagementService.getTmPersonnelMasterHistory(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TmPersonnelMasterAuditResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/tm/getPersonnelIdWithExpiredSkill", method = RequestMethod.PUT)
    public ExpiredSkillPersonnelIdResponseDTO getPersonnelIdWithExpiredSkill(@RequestBody PersonnelIdWithExpiredSkillRequestDTO request) {
        ExpiredSkillPersonnelIdResponseDTO response = null;
        //this end-point is being called from tip-expired-skill-search-form
        try {
            response = trainingManagementService.getPersonnelIdWithExpiredSkill(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ExpiredSkillPersonnelIdResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/tm/tmParameters", method = RequestMethod.PUT)
    public TmParametersResponseDTO tmParametersList(@RequestBody TmParametersRequestDTO request) {
        TmParametersResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTMCourseTemplate598", "TMfrmTMClassSchedule571","TMfrmTMPersonnelMaster571", "TMfrmGInspSkillLevel571"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null) {
                    response = trainingManagementService.tmParameters(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TmParametersResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/tm/updatePersonnelToSkillRecords", method = RequestMethod.PUT)
    public UpdatePersonnelToSkillRecordsResponseDTO updatePersonnelToSkillRecords(@RequestBody UpdatePersonnelToSkillRecordsRequestDTO req) {
        UpdatePersonnelToSkillRecordsResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmGEmpToInspSkills571"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = trainingManagementService.updatePersonnelToSkillRecords(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new UpdatePersonnelToSkillRecordsResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/tm/getSkillLevelListByLoginId", method = RequestMethod.PUT)
    public SkillLevelListByLoginIdResponseDTO getSkillLevelListByLoginId(@RequestBody SkillLevelListByLogInIdRequestDTO request) {
        SkillLevelListByLoginIdResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGTCalibration231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = trainingManagementService.getSkillLevelListByLoginId(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new SkillLevelListByLoginIdResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/tm/skillsExpiration", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> getSkillsExpirationReport(@RequestBody TmSkillsReportRequestDTO request) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTMSkillExpirationRPT573"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    ReportResponseDTO attachment = trainingManagementReportService.generateSkillsExpirationReport(request);
                    String message = attachment.getMessage();
                    HttpHeaders headers = new HttpHeaders();
                    byte[] contents = new byte[0];
                    if (!isNullorEmpty(message)) {
                        headers.add("Warning", message);
                        headers.add("Access-Control-Expose-Headers", "Warning");
                        headers.setContentDispositionFormData("", "");
                    } else {
                        contents = attachment.getAttachment();
                        headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                        String filename = attachment.getFilename();
                        ContentDisposition contentDisposition = ContentDisposition.builder("inline")
                                .filename(filename)
                                .build();
                        headers.setContentDisposition(contentDisposition);
                        headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                        headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                    }
                    response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }


    @RequestMapping(value = "/tm/skillLevelByPersonnel", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> getSkillsLevelByPersonnelReport(@RequestBody TmSkillsReportRequestDTO request) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTMSkillLevelByEmpRpt573"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    ReportResponseDTO attachment = trainingManagementReportService.generateSkillLevelByPersonnelReport(request);
                    String message = attachment.getMessage();
                    if (!isNullorEmpty(message)) {
                        HttpHeaders headers = new HttpHeaders();
                        headers.add("Warning", message);
                        headers.add("Access-Control-Expose-Headers", "Warning");
                        headers.setContentDispositionFormData("", "");
                        byte[] contents = new byte[0];
                        response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
                    } else {
                        byte[] contents = attachment.getAttachment();
                        HttpHeaders headers = new HttpHeaders();
                        headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                        String filename = attachment.getFilename();
                        ContentDisposition contentDisposition = ContentDisposition.builder("inline")
                                .filename(filename)
                                .build();
                        headers.setContentDisposition(contentDisposition);
                        headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                        headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                        response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
                    }
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }

}
