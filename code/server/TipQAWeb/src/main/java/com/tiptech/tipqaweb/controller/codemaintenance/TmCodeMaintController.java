// LINT_TAG 276468D67CAD91EC96A78FC5A92B6D1779A8C992F8CDD6821ECB733A8DA346B6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller.codemaintenance;

import com.tiptech.tipqadatamodel.dto.JobTypeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.JobTypeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.JobTypeUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.JobTypeUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelClassListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelClassListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelClassUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelClassUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelTypeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelTypeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelTypeUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelTypeUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.RoomSetupListRequestDTO;
import com.tiptech.tipqadatamodel.dto.RoomSetupListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RoomSetupUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.RoomSetupUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.SkillClassificationListRequestDTO;
import com.tiptech.tipqadatamodel.dto.SkillClassificationListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SkillClassificationUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.SkillClassificationUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.SurveyFollowUpListRequestDTO;
import com.tiptech.tipqadatamodel.dto.SurveyFollowUpListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SurveyFollowUpUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.SurveyFollowUpUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.TmParametersListRequestDTO;
import com.tiptech.tipqadatamodel.dto.TmParametersListResponseDTO;
import com.tiptech.tipqadatamodel.dto.TrainingMethodListRequestDTO;
import com.tiptech.tipqadatamodel.dto.TrainingMethodListResponseDTO;
import com.tiptech.tipqadatamodel.dto.TrainingMethodUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.TrainingMethodUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.TrainingTypeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.TrainingTypeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.TrainingTypeUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.TrainingTypeUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.TmSetupUpdateRequestDTO;
import com.tiptech.tipqaservices.service.TmCodeMaintService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
/**
 *
 * @author rs
 */
@RestController(value = "TmCodeMaintController")
public class TmCodeMaintController {
     
    final static Logger logger = LogManager.getLogger(CommonCodeMaintController.class);
     
    @Autowired
    private TmCodeMaintService tmCodeMaintService;

    @Autowired
    private HttpSession httpSession;
     
    @RequestMapping(value = "/cm/getJobTypeList", method = RequestMethod.PUT)
    public JobTypeListResponseDTO getJobTypeList(@RequestBody JobTypeListRequestDTO request) {
        JobTypeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTMJobCode575"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = tmCodeMaintService.getJobTypeList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new JobTypeListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveJobType", method = RequestMethod.PUT)
    public JobTypeUpdateResponseDTO updateSaveJobType(@RequestBody JobTypeUpdateRequestDTO request) {
        JobTypeUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"APQfrmApqVoid1079", "TMfrmTMJobCode575"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = tmCodeMaintService.updateSaveJobType(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new JobTypeUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getPersonnelClassList", method = RequestMethod.PUT)
    public PersonnelClassListResponseDTO getPersonnelClassList(@RequestBody PersonnelClassListRequestDTO request) {
        PersonnelClassListResponseDTO response = null;
        //this end-point is being called from tip-personnel-class-find-form
        try {
            if (request != null && request.validate()) {
                response = tmCodeMaintService.getPersonnelClassList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new PersonnelClassListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSavePersonnelClass", method = RequestMethod.PUT)
    public PersonnelClassUpdateResponseDTO updateSavePersonnelClass(@RequestBody PersonnelClassUpdateRequestDTO request) {
        PersonnelClassUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTMPersonnelClass575"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = tmCodeMaintService.updateSavePersonnelClass(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new PersonnelClassUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getPersonnelTypeList", method = RequestMethod.PUT)
    public PersonnelTypeListResponseDTO getPersonnelTypeList(@RequestBody PersonnelTypeListRequestDTO request) {
        PersonnelTypeListResponseDTO response = null;
        //this end-point is being called from tip-personnel-type-find-form
        try {
            if (request != null && request.validate()) {
                response = tmCodeMaintService.getPersonnelTypeList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new PersonnelTypeListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSavePersonnelType", method = RequestMethod.PUT)
    public PersonnelTypeUpdateResponseDTO updateSavePersonnelType(@RequestBody PersonnelTypeUpdateRequestDTO request) {
        PersonnelTypeUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTMPersonnelType575"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = tmCodeMaintService.updateSavePersonnelType(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new PersonnelTypeUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getSkillClassificationList", method = RequestMethod.PUT)
    public SkillClassificationListResponseDTO getSkillClassificationList(@RequestBody SkillClassificationListRequestDTO request) {
        SkillClassificationListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmGInspSkillClass575", "TMfrmGInspSkillLevel571"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = tmCodeMaintService.getSkillClassificationList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SkillClassificationListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveSkillClassification", method = RequestMethod.PUT)
    public SkillClassificationUpdateResponseDTO updateSaveSkillClassification(@RequestBody SkillClassificationUpdateRequestDTO request) {
        SkillClassificationUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmGInspSkillClass575"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = tmCodeMaintService.updateSaveSkillClassification(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SkillClassificationUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getSurveyFollowUpList", method = RequestMethod.PUT)
    public SurveyFollowUpListResponseDTO getSurveyFollowUpList(@RequestBody SurveyFollowUpListRequestDTO request) {
        SurveyFollowUpListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTMSurveyFrequency575","TMfrmTMCourseTemplate598", "TMfrmTMClassSchedule571"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = tmCodeMaintService.getSurveyFollowUpList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SurveyFollowUpListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveSurveyFollowUp", method = RequestMethod.PUT)
    public SurveyFollowUpUpdateResponseDTO updateSaveSurveyFollowUp(@RequestBody SurveyFollowUpUpdateRequestDTO request) {
        SurveyFollowUpUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTMSurveyFrequency575"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = tmCodeMaintService.updateSaveSurveyFollowUp(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SurveyFollowUpUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getTrainingMethodList", method = RequestMethod.PUT)
    public TrainingMethodListResponseDTO getTrainingMethodList(@RequestBody TrainingMethodListRequestDTO request) {
        TrainingMethodListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTMTrainingMethod575", "TMfrmTMCourseTemplate598", "TMfrmTMClassSchedule571"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = tmCodeMaintService.getTrainingMethodList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TrainingMethodListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveTrainingMethod", method = RequestMethod.PUT)
    public TrainingMethodUpdateResponseDTO updateSaveTrainingMethod(@RequestBody TrainingMethodUpdateRequestDTO request) {
        TrainingMethodUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTMTrainingMethod575"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = tmCodeMaintService.updateSaveTrainingMethod(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TrainingMethodUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getRoomSetupList", method = RequestMethod.PUT)
    public RoomSetupListResponseDTO getRoomSetupList(@RequestBody RoomSetupListRequestDTO request) {
        RoomSetupListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTMRoomSetup575","TMfrmTMCourseTemplate598","TMfrmGEmpToInspSkills571"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = tmCodeMaintService.getRoomSetupList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RoomSetupListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveRoomSetup", method = RequestMethod.PUT)
    public RoomSetupUpdateResponseDTO updateSaveRoomSetup(@RequestBody RoomSetupUpdateRequestDTO request) {
        RoomSetupUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTMRoomSetup575"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = tmCodeMaintService.updateSaveRoomSetup(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RoomSetupUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getTrainingTypeList", method = RequestMethod.PUT)
    public TrainingTypeListResponseDTO getTrainingTypeList(@RequestBody TrainingTypeListRequestDTO request) {
        TrainingTypeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTMTrainingType575", "TMfrmGInspSkillLevel571"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = tmCodeMaintService.getTrainingTypeList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TrainingTypeListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveTrainingType", method = RequestMethod.PUT)
    public TrainingTypeUpdateResponseDTO updateSaveTrainingType(@RequestBody TrainingTypeUpdateRequestDTO request) {
        TrainingTypeUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTMTrainingType575"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = tmCodeMaintService.updateSaveTrainingType(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TrainingTypeUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/tmParametersList", method = RequestMethod.PUT)
    public TmParametersListResponseDTO tmParametersList(@RequestBody TmParametersListRequestDTO request) {
        TmParametersListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTMSetup577"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null) {
                    response = tmCodeMaintService.tmParametersList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TmParametersListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/updateTmSetup", method = RequestMethod.PUT)
    public TmSetupUpdateRequestDTO updateTmSetupParams(@RequestBody TmSetupUpdateRequestDTO request) {
        TmSetupUpdateRequestDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTMSetup577"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null) {
                    response = tmCodeMaintService.updateTmSetup(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TmSetupUpdateRequestDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
}
