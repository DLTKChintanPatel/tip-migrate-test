// LINT_TAG 1264B00BA6A9966EFDB8ECED719C88F6A9D9870B461688B9879D862496899E62
//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CopyOperationCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeResponseDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeToCommonCriteriaResponseDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeToCommonCriteriaResponseListDTO;
import com.tiptech.tipqadatamodel.dto.OperationDefectRelationListResponseDTO;
import com.tiptech.tipqadatamodel.dto.OperationSkillAndDefectRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.OperationSkillRelationListResponseDTO;
import com.tiptech.tipqadatamodel.dto.OperationToCommonCriteriaListRequestDTO;
import com.tiptech.tipqadatamodel.dto.OperationToCommonCriteriaRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.OpCriteriaReqToolListRequestDTO;
import com.tiptech.tipqaservices.dto.OpCriteriaReqToolListResponseDTO;
import com.tiptech.tipqaservices.dto.OperationCodeAuditTrailRequestDTO;
import com.tiptech.tipqaservices.dto.OperationCodeAuditTrailResponseDTO;
import com.tiptech.tipqaservices.dto.ParentChileBuListResponseDTO;
import com.tiptech.tipqaservices.dto.SaveOperationCodeDataRequestDTO;
import com.tiptech.tipqaservices.dto.SaveOperationCodeResponseDTO;
import com.tiptech.tipqaservices.service.OperationCodeService;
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

@RestController(value = "OperationCodeController")
public class OperationCodeController {
    
    final static Logger logger = LogManager.getLogger(OperationCodeController.class);
    
    @Autowired
    private OperationCodeService operationCodeService;

    @Autowired
    private HttpSession httpSession;
    
    @RequestMapping(value = "/getOperationCode", method = RequestMethod.PUT)
    public OperationCodeResponseDTO getOperationCode(@RequestBody OperationCodeRequestDTO request){
        OperationCodeResponseDTO operationCodeResponseDTO = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4", "IPfrmIpRecord121", "NCfrmNcType372", "NCfrmNcProcess65", "SNfrmSnTestInsp5", "SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    operationCodeResponseDTO = operationCodeService.getOperationCode(request.getOperation(), request.getBusinessUnit());
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            operationCodeResponseDTO = new OperationCodeResponseDTO();
            operationCodeResponseDTO.setMessage(e.getMessage());
            operationCodeResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return operationCodeResponseDTO;
    }
    
    @RequestMapping(value = "/getOperationCodeQueryResult", method = RequestMethod.PUT)
    public OperationCodeQueryResponseDTO getOperationCodeQueryList(@RequestBody OperationCodeQueryRequestDTO request){
        OperationCodeQueryResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmOperation953", "SFEfrmGOperation828", "SFEfrmManufacturingPlan822", "IPfrmIPCurrAutoLevel121", "IPfrmIpOperationToCrit121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = operationCodeService.getOperationCodeQueryResult(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new OperationCodeQueryResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/getOperationSkillRelationList", method = RequestMethod.PUT)
    public OperationSkillRelationListResponseDTO getOperationSkillRelationListResponse(@RequestBody OperationSkillAndDefectRelationRequestDTO request){
        OperationSkillRelationListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmManufacturingPlan822", "SFEfrmGOperation828", "MDfrmOperation953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = operationCodeService.getOperationSkillRelationListResult(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new OperationSkillRelationListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/getOperationDefectRelationList", method = RequestMethod.PUT)
    public OperationDefectRelationListResponseDTO getOperationDefectRelationListResponse(@RequestBody OperationSkillAndDefectRelationRequestDTO request){
        OperationDefectRelationListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmOperation953", "SFEfrmGOperation828", "SFEfrmManufacturingPlan822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = operationCodeService.getOperationDefectRelationListResult(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new OperationDefectRelationListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/getOperationCodeAuditTrail", method = RequestMethod.PUT)
    public OperationCodeAuditTrailResponseDTO getOperationDefectRelationListResponse(@RequestBody OperationCodeAuditTrailRequestDTO request){
        OperationCodeAuditTrailResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmManufacturingPlan822","SFEfrmGOperation828", "MDfrmOperation953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = operationCodeService.getOperationCodeAuditTrail(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new OperationCodeAuditTrailResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/saveOrUpdateOperationCodeData", method = RequestMethod.PUT)
    public SaveOperationCodeResponseDTO saveOrUpdateOperationCodeData(@RequestBody SaveOperationCodeDataRequestDTO request){
        SaveOperationCodeResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmGOperation828", "MDfrmOperation953","SFEfrmManufacturingPlan822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = operationCodeService.saveOrUpdateOperationCodeData(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveOperationCodeResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    //to do
    @RequestMapping(value = "/getParentAndChildBuList", method = RequestMethod.PUT)
    public ParentChileBuListResponseDTO getParentAndChildBuList(@RequestBody BaseRequestDTO request){
        ParentChileBuListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmGOperation828", "MDfrmOperation953", "SFEfrmManufacturingPlan822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = operationCodeService.getParentAndChildBuList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            response = new ParentChileBuListResponseDTO();
            response.setMessage(ex.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/copyOperationCode", method = RequestMethod.PUT)
    public SaveOperationCodeResponseDTO copyOperationCodeData(@RequestBody CopyOperationCodeRequestDTO request){
        SaveOperationCodeResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmGOperation828", "MDfrmOperation953", "SFEfrmManufacturingPlan822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = operationCodeService.copyOperationCodeData(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveOperationCodeResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    @RequestMapping(value = "/getOperationToCommonCriteriaList", method = RequestMethod.PUT)
    public OperationCodeToCommonCriteriaResponseListDTO getOperationToCommonCriteriaList(@RequestBody OperationCodeRequestDTO request){
        OperationCodeToCommonCriteriaResponseListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpOperationToCrit121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = operationCodeService.getOperationToCommonCriteriaList(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new OperationCodeToCommonCriteriaResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    @RequestMapping(value = "/getOperationToCommonCriteria", method = RequestMethod.PUT)
    public OperationCodeToCommonCriteriaResponseDTO getOperationToCommonCriteria(@RequestBody OperationToCommonCriteriaRequestDTO request){
        OperationCodeToCommonCriteriaResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpOperationToCrit121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = operationCodeService.getOperationCodeToCommonCriteria(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new OperationCodeToCommonCriteriaResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    //saveOperationToCommonCriteria
    @RequestMapping(value = "/createOrUpdateOperationToCommonCriteria", method = RequestMethod.PUT)
    public BaseDTO createOrUpdateOperationToCommonCriteria(@RequestBody OperationToCommonCriteriaRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpOperationToCrit121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = operationCodeService.createOrUpdateOperationCodeToCommonCriteria(request);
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
    
    @RequestMapping(value = "/insertMultipleOperationToCommonCriteria", method = RequestMethod.PUT)
    public BaseDTO insertMultipleOperationToCommonCriteria(@RequestBody OperationToCommonCriteriaListRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpOperationToCrit121"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = operationCodeService.createOrUpdateMultipleOpToCommonCriteria(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        }catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/deleteOperationToCommonCriteria", method = RequestMethod.PUT)
    public BaseDTO deleteOperationCodeToCommonCriteriaList(@RequestBody OperationToCommonCriteriaRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpOperationToCrit121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = operationCodeService.deleteOperationCodeToCommonCriteria(request);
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
    
    @RequestMapping(value = "op/getOpCriteriaReqToolList", method = RequestMethod.PUT)
    public OpCriteriaReqToolListResponseDTO getOpCriteriaReqToolList(@RequestBody OpCriteriaReqToolListRequestDTO request){
        OpCriteriaReqToolListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmManufacturingPlan822", "SFEfrmGOperation828", "MDfrmOperation953"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = operationCodeService.getOpCriteriaReqToolList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e){
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new OpCriteriaReqToolListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
