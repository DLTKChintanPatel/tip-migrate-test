// LINT_TAG 2505376401B8E11E1B0C758AB20070874CDF32848DD36746680255A9FA39BF94
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GetNcTypeToNcProcessReportTypeResponseDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeCaRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeCaRelationResponseDTO;
import com.tiptech.tipqadatamodel.dto.UpdateNcTypeCaRelationRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.CreateOrUpdateNcApprovalGroupRequestDTO;
import com.tiptech.tipqaservices.dto.CreateOrUpdateNcProcReportTypeRequestDTO;
import com.tiptech.tipqaservices.dto.CreateUpdateDeleteNcTypeToCauseCodeRequestDTO;
import com.tiptech.tipqaservices.dto.CreateUpdateDeleteNcTypeToDefectCodeRequestDTO;
import com.tiptech.tipqaservices.dto.CreateUpdateDeleteNcTypeToDispCodeRequestDTO;
import com.tiptech.tipqaservices.dto.GetApprovalGroupByNcTypeListRequestDTO;
import com.tiptech.tipqaservices.dto.GetDispositionCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.GetTaskPlanTemplateListForNcTypeRequestDTO;
import com.tiptech.tipqaservices.dto.GetTaskPlanTemplateListForNcTypeResponseDTO;
import com.tiptech.tipqaservices.dto.GetNcProcessReportListResponseDTO;
import com.tiptech.tipqaservices.dto.GetNcTypeToCauseCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.GetNcTypeToDefectCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.GetNcTypeToDispCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.NcBaseDTO;
import com.tiptech.tipqaservices.dto.NcTypeHistoryListResponseDTO;
import com.tiptech.tipqaservices.dto.NcTypeRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateTaskPlanTemplateListForNcTypeRequestDTO;
import com.tiptech.tipqaservices.service.NcTypeService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import javax.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;

/**
 *
 * @author Dhaivat
 */
@RestController(value = "NcTypeController")
public class NcTypeController {
    
    final static Logger logger = LogManager.getLogger(NcTypeController.class);

    @Autowired
    private NcTypeService ncTypeService;

    @Autowired
    private HttpSession httpSession;
    
    @RequestMapping(value = "nc/getNcTypeHistList", method = RequestMethod.PUT)
    public @ResponseBody NcTypeHistoryListResponseDTO getNcTypeHistList(@RequestBody NcTypeRequestDTO aRequest) {
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcType372"};
        NcTypeHistoryListResponseDTO response = null;
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = ncTypeService.getNcTypeHistList(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NcTypeHistoryListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "nc/getApprovalGroupByNcType", method = RequestMethod.PUT)
    public @ResponseBody GetApprovalGroupByNcTypeListRequestDTO getApprovalGroupByNcType(@RequestBody NcTypeRequestDTO aRequest) {
        GetApprovalGroupByNcTypeListRequestDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcType372"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = ncTypeService.getApprovalGroupByNcType(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetApprovalGroupByNcTypeListRequestDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "nc/createUpdateDeleteNcApproval", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO createOrUpdateNcApproval(@RequestBody CreateOrUpdateNcApprovalGroupRequestDTO aRequest) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcType372"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = ncTypeService.createOrUpdateNcApprovalGroup(aRequest);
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
    
    @RequestMapping(value = "nc/getDispositionCodeListForNcType", method = RequestMethod.PUT)
    public @ResponseBody GetDispositionCodeListResponseDTO getDispositionCodeListForNcType(@RequestBody NcTypeRequestDTO aRequest) {
        GetDispositionCodeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcType372"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = ncTypeService.getDispositionCodeListForNcType(aRequest);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetDispositionCodeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "nc/getTaskPlanTemplateListForNcType", method = RequestMethod.PUT)
    public @ResponseBody GetTaskPlanTemplateListForNcTypeResponseDTO getTaskPlanTemplateListForNcType(@RequestBody GetTaskPlanTemplateListForNcTypeRequestDTO aRequest) {
        GetTaskPlanTemplateListForNcTypeResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcType372"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = ncTypeService.getTaskPlanTemplateListForNcType(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetTaskPlanTemplateListForNcTypeResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "nc/updateTaskPlanTemplateListForNcType", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO updateTaskPlanTemplateListForNcType(@RequestBody UpdateTaskPlanTemplateListForNcTypeRequestDTO aRequest) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcType372"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = ncTypeService.updateTaskPlanTemplateListForNcType(aRequest);
                }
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
    
    @RequestMapping(value = "nc/getNcTypeCaRelation", method = RequestMethod.PUT)
    public @ResponseBody NcTypeCaRelationResponseDTO getNcTypeCaRelation(@RequestBody NcTypeCaRelationRequestDTO aRequest) {
        NcTypeCaRelationResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcType372", "NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = ncTypeService.getNcTypeCaRelation(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NcTypeCaRelationResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "nc/getNcProcessReportTypeRecordsList", method = RequestMethod.PUT)
    public @ResponseBody GetNcProcessReportListResponseDTO getNcProcessReportTypeRecordsList(@RequestBody NcBaseDTO request){
        GetNcProcessReportListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcType372"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = ncTypeService.getNcProcessReportTypeRecordsList(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetNcProcessReportListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "nc/getNcTypeToNcProcessReportTypeList", method = RequestMethod.PUT)
    public @ResponseBody GetNcTypeToNcProcessReportTypeResponseDTO getNcTypeToNcProcessReportTypeList(@RequestBody NcTypeRequestDTO request){
        GetNcTypeToNcProcessReportTypeResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcType372", "NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = ncTypeService.getNcTypeToNcProcessReportList(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetNcTypeToNcProcessReportTypeResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "nc/createUpdateDeleteNcTypeToNcProcReportType", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO createUpdateDeleteNcTypeToNcProcReportType(@RequestBody CreateOrUpdateNcProcReportTypeRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcType372"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = ncTypeService.createUpdateDeleteNcTypeToNcProcReportTypeRecord(request);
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
    
    @RequestMapping(value = "nc/updateNcTypeCaRelation", method = RequestMethod.PUT)
    public @ResponseBody NcTypeCaRelationResponseDTO updateNcTypeCaRelation(@RequestBody UpdateNcTypeCaRelationRequestDTO request){
        NcTypeCaRelationResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcType372"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = ncTypeService.updateNcTypeCaRelation(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NcTypeCaRelationResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
        
    @RequestMapping(value = "nc/getNcTypeToCauseCodeList", method = RequestMethod.PUT)
    public @ResponseBody GetNcTypeToCauseCodeListResponseDTO getNcTypeToCauseCodeList(@RequestBody NcTypeRequestDTO request){
        GetNcTypeToCauseCodeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcType372"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = ncTypeService.getNcTypeToCauseCodeList(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetNcTypeToCauseCodeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    
    @RequestMapping(value = "nc/createUpdateDeleteNcTypeToCauseCodeList", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO createUpdateDeleteNcTypeToCauseCodeList(@RequestBody CreateUpdateDeleteNcTypeToCauseCodeRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcType372"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = ncTypeService.createUpdateDeleteNcTypeToCauseCodeRealtionList(request);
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
    
    @RequestMapping(value = "nc/getNcTypeToDefectCodeList", method = RequestMethod.PUT)
    public @ResponseBody GetNcTypeToDefectCodeListResponseDTO getNcTypeToDefectCodeList(@RequestBody NcTypeRequestDTO request){
        GetNcTypeToDefectCodeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcType372"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = ncTypeService.getNcTypeToDefectCodeList(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetNcTypeToDefectCodeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "nc/createUpdateDeleteNcTypeToDefectCodeList", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO createUpdateDeleteNcTypeToDefectCodeList(@RequestBody CreateUpdateDeleteNcTypeToDefectCodeRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcType372"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = ncTypeService.createUpdateDeleteNcTypeToDefectCodeRealtionList(request);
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
    
    @RequestMapping(value = "nc/getNcTypeToDispositionCodeList", method = RequestMethod.PUT)
    public @ResponseBody GetNcTypeToDispCodeListResponseDTO getNcTypeToDispositionCodeList(@RequestBody NcTypeRequestDTO request){
        GetNcTypeToDispCodeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcType372"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = ncTypeService.getNcTypeToDispCodeList(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetNcTypeToDispCodeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "nc/createUpdateDeleteNcTypeToDispCodeList", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO createUpdateDeleteNcTypeToDispCodeList(@RequestBody CreateUpdateDeleteNcTypeToDispCodeRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcType372"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = ncTypeService.createUpdateDeleteNcTypeToDispCodeRealtionList(request);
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
    
    @RequestMapping(value = "nc/deleteNcTypeRecord", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO deleteNcTypeRecord(@RequestBody NcTypeRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcType372"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = ncTypeService.deleteNcTypeRecord(request);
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
    
}
