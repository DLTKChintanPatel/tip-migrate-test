// LINT_TAG 8DE95F917BD56BF730FFF6CB77614BD3EBF8A012568D952540002042723E313B
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetContractRequestDTO;
import com.tiptech.tipqadatamodel.dto.ManufacturingPlanDTO;
import com.tiptech.tipqadatamodel.dto.MfgPlanforDashboardRequestDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkInstChangeEventResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationStepModifiedResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.AddOperationCodeToPlanRequestDTO;
import com.tiptech.tipqaservices.dto.AddOperationCodeToPlanResponseDTO;
import com.tiptech.tipqaservices.dto.ApplyPriorManufacturingPlanRequestDTO;
import com.tiptech.tipqaservices.dto.ApplyPriorManufacturingPlanResponseDTO;
import com.tiptech.tipqaservices.dto.CancelChangeEventRequestDTO;
import com.tiptech.tipqaservices.dto.CancelManufacturingaPlanRequestDTO;
import com.tiptech.tipqaservices.dto.CancelManufacturingaPlanResponseDTO;
import com.tiptech.tipqaservices.dto.CancelPlanApprovalRequestDTO;
import com.tiptech.tipqaservices.dto.CopyStepsToWorkOrderRequestDTO;
import com.tiptech.tipqaservices.dto.CreateUpdatePlanApprovalRequestDTO;
import com.tiptech.tipqaservices.dto.DeleteGdProgramToLoginRequestDTO;
import com.tiptech.tipqaservices.dto.DeleteGdProjectToLoginRequestDTO;
import com.tiptech.tipqaservices.dto.GPlanApprListRequestDTO;
import com.tiptech.tipqaservices.dto.GPlanApprListResponseDTO;
import com.tiptech.tipqaservices.dto.GPlanningTypeRequestDTO;
import com.tiptech.tipqaservices.dto.GPlanningTypeResponseDTO;
import com.tiptech.tipqaservices.dto.GPlanningTypeResponseListDTO;
import com.tiptech.tipqaservices.dto.GPlanningTypeUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.GdProgramToLoginListRequestDTO;
import com.tiptech.tipqaservices.dto.GdProgramToLoginListResponseDTO;
import com.tiptech.tipqaservices.dto.GdProjectToLoginListRequestDTO;
import com.tiptech.tipqaservices.dto.GdProjectToLoginListResponseDTO;
import com.tiptech.tipqaservices.dto.GetContractListRequestDTO;
import com.tiptech.tipqaservices.dto.GetManufacturingPlanReportRequestDTO;
import com.tiptech.tipqaservices.dto.GetRouteCodeByPlanRequestDTO;
import com.tiptech.tipqaservices.dto.GetSpecificInstructiosForPlanRequestDTO;
import com.tiptech.tipqaservices.dto.GetSpecificInstructiosForPlanResponseDTO;
import com.tiptech.tipqaservices.dto.GetSummeryChagesForPlanRequestDTO;
import com.tiptech.tipqaservices.dto.GetSummeryChagesForPlanResponseDTO;
import com.tiptech.tipqaservices.dto.ManufacturingPlanAuditTrailRequestDTO;
import com.tiptech.tipqaservices.dto.ManufacturingPlanAuditTrailResponseDTO;
import com.tiptech.tipqaservices.dto.ManufacturingPlanListRequestDTO;
import com.tiptech.tipqaservices.dto.ManufacturingPlanListResponseDTO;
import com.tiptech.tipqaservices.dto.ManufacturingPlanQueryListResponseDTO;
import com.tiptech.tipqaservices.dto.ManufacturingPlanRequestDTO;
import com.tiptech.tipqaservices.dto.ManufacturingPlanResponseDTO;
import com.tiptech.tipqaservices.dto.MfgPlanApplyRoutingStepsRequestDTO;
import com.tiptech.tipqaservices.dto.RecordLockStatusDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.RoutingStepRelationResponseDTO;
import com.tiptech.tipqaservices.dto.RoutingUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SavePlanApprovalCommentsRequestDTO;
import com.tiptech.tipqaservices.dto.SaveUpdateGdProgramToLoginRequestDTO;
import com.tiptech.tipqaservices.dto.SaveUpdateGdProjectToLoginRequestDTO;
import com.tiptech.tipqaservices.dto.SaveUpdateManufacturingPlanRequestDTO;
import com.tiptech.tipqaservices.dto.SaveUpdateManufacturingPlanResponseDTO;
import com.tiptech.tipqaservices.dto.SaveWorkOrderResponseDTO;
import com.tiptech.tipqaservices.dto.UpdateReadyForApprovalStatusRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateReadyForApprovalStatusResponseDTO;
import com.tiptech.tipqaservices.dto.WorkOrderUpdateNotificationDTO;
import com.tiptech.tipqaservices.service.ManufacturingPlanService;
import com.tiptech.tipqaservices.service.UserInfo;
import com.tiptech.tipqaservices.service.WorkOrderService;
import com.tiptech.tipqaweb.service.PushNotificationService;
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
import org.springframework.web.bind.annotation.RestController;

import java.util.ArrayList;
import java.util.List;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;


@RestController(value = "ManufacturingPlanController")
public class ManufacturingPlanController {
    
    final static Logger logger = LogManager.getLogger(ManufacturingPlanController.class);
    
    @Autowired
    private UserInfo userInfo;

    @Autowired
    private PushNotificationService pushNotificationService;
    
    @Autowired
    private ManufacturingPlanService manufacturingPlanService;
    
    @Autowired
    private WorkOrderService workOrderService;

    @Autowired
    private HttpSession httpSession;
    
    @RequestMapping(value = "gd/getManufacturingPlanList", method = RequestMethod.PUT)
    public ManufacturingPlanListResponseDTO getManufacturingPlanList(@RequestBody ManufacturingPlanListRequestDTO request) {
        ManufacturingPlanListResponseDTO response = null;
        //this end-point is being called from find-form tip-mfg-plan-find-form
        try {
            if(request != null && request.validate()) {
                response = manufacturingPlanService.getManufacturingPlanList(request);
            }
        } catch (Exception e) {
            response = new ManufacturingPlanListResponseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        
        return response;
    }
    
    @RequestMapping(value = "gd/getGdProgramToLoginList", method = RequestMethod.PUT)
    public GdProgramToLoginListResponseDTO getGdProgramToLoginList(@RequestBody GdProgramToLoginListRequestDTO request) {
        GdProgramToLoginListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmProgramToPlanAprovalRelation953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.getGdProgramToLoginList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new GdProgramToLoginListResponseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        
        return response;
    }
    
    @RequestMapping(value = "gd/saveUpdateGdProgramToLogin", method = RequestMethod.PUT)
    public BaseDTO saveUpdateGdProgramToLogin(@RequestBody SaveUpdateGdProgramToLoginRequestDTO request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmProgramToPlanAprovalRelation953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.saveUpdateGdProgramToLogin(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        
        return response;
    }
    
    @RequestMapping(value = "gd/deleteGdProgramToLogin", method = RequestMethod.PUT)
    public BaseDTO deleteGdProgramToLogin(@RequestBody DeleteGdProgramToLoginRequestDTO request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmProgramToPlanAprovalRelation953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.deleteGdProgramToLogin(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        
        return response;
    }
    
    @RequestMapping(value = "gd/getGPlanningTypeList", method = RequestMethod.PUT)
    public GPlanningTypeResponseListDTO getGPlanningTypeList(@RequestBody GPlanningTypeRequestDTO request){
        GPlanningTypeResponseListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmPlanningType953", "SFEfrmManufacturingPlan822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.getGPlanningTypeList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new GPlanningTypeResponseListDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }
    
    @RequestMapping(value = "gd/saveOrUpdateGPlanningType", method = RequestMethod.PUT)
    public GPlanningTypeResponseDTO saveOrUpdateGPlanningType(@RequestBody GPlanningTypeUpdateRequestDTO request) {
        GPlanningTypeResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmPlanningType953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.saveOrUpdateGPlanningType(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GPlanningTypeResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "gd/getContractProjectList", method = RequestMethod.PUT)
    public GetContractListRequestDTO getContractProjectList(@RequestBody GetContractRequestDTO request){
        GetContractListRequestDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmProjectToPlanApprovalRelation953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.getContractList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetContractListRequestDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "gd/getGdProjectToLoginList", method = RequestMethod.PUT)
    public GdProjectToLoginListResponseDTO getGdProjectToLoginList(@RequestBody GdProjectToLoginListRequestDTO request){
        GdProjectToLoginListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmProjectToPlanApprovalRelation953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.getGdProjectToLoginList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new GdProjectToLoginListResponseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }
    
    @RequestMapping(value = "gd/saveUpdateGdProjectToLogin", method = RequestMethod.PUT)
    public BaseDTO saveUpdateGdProjectToLogin(@RequestBody SaveUpdateGdProjectToLoginRequestDTO request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmProjectToPlanApprovalRelation953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.saveUpdateGdProjectToLogin(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        
        return response;
    }
    
    @RequestMapping(value = "gd/deleteGdProjectToLogin", method = RequestMethod.PUT)
    public BaseDTO deleteGdProjectToLogin(@RequestBody DeleteGdProjectToLoginRequestDTO request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmProjectToPlanApprovalRelation953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.deleteGdProjectToLogin(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        
        return response;
    }
    
    @RequestMapping(value = "gd/getRouteCodeByManufacturingPlan", method = RequestMethod.PUT)
    public RoutingStepRelationResponseDTO getRouteCodeByManufacturingPlan(@RequestBody GetRouteCodeByPlanRequestDTO request){
        RoutingStepRelationResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmSnSpecInstruct828", "SNfrmSnSpecInstruct218", "SFEfrmManufacturingPlan822", "MDfrmRouting953", "SFEfrmManufacturingPlan822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.getRouteCodeByManufacturingPlan(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new RoutingStepRelationResponseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        
        return response;
    }
    
    @RequestMapping(value = "gd/getOperationCodeDetailsList", method = RequestMethod.PUT)
    public OperationCodeQueryResponseDTO getOperationCodeDetailsList(@RequestBody MfgPlanApplyRoutingStepsRequestDTO request) {
        OperationCodeQueryResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if(request != null && request.validate()) {
                response = manufacturingPlanService.getOperationCodeDetailsList(request);
            }
        } catch (Exception e) {
            response = new OperationCodeQueryResponseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        
        return response;
    }
    
    @RequestMapping(value = "gd/applyRoutingOperationSteps", method = RequestMethod.PUT)
    public RoutingUpdateResponseDTO applyRoutingOperationSteps(@RequestBody MfgPlanApplyRoutingStepsRequestDTO request) {
        RoutingUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmManufacturingPlan822", "MDfrmRouting953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.applyRoutingOperationSteps(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RoutingUpdateResponseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }

        return response;
    }
    
    @RequestMapping(value = "gd/addRouteToPlan", method = RequestMethod.PUT)
    public RoutingUpdateResponseDTO addRouteToPlan(@RequestBody MfgPlanApplyRoutingStepsRequestDTO request) throws Throwable {
        RoutingUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmRouting953", "SFEfrmManufacturingPlan822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.addRouteToPlan(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new RoutingUpdateResponseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        
        return response;
    }
    
    @RequestMapping(value = "gd/copyPlanRouteSteps", method = RequestMethod.PUT)
    public RoutingUpdateResponseDTO copyPlanRouteSteps(@RequestBody MfgPlanApplyRoutingStepsRequestDTO request) {
        RoutingUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmRouting953", "SFEfrmManufacturingPlan822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.copyPlanRouteSteps(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RoutingUpdateResponseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        
        return response;
    }
    
    @RequestMapping(value = "gd/removeRoutingFromPlan", method = RequestMethod.PUT)
    public RoutingUpdateResponseDTO removeRoutingFromPlan(@RequestBody MfgPlanApplyRoutingStepsRequestDTO request) {
        RoutingUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmRouting953", "SFEfrmManufacturingPlan822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.removeRoutingFromPlan(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new RoutingUpdateResponseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        
        return response;
    }
    
    @RequestMapping(value = "gd/updateManufacturingPlan", method = RequestMethod.PUT)
    public SaveUpdateManufacturingPlanResponseDTO updateManufacturingPlan(@RequestBody MfgPlanApplyRoutingStepsRequestDTO request) throws Throwable{
        SaveUpdateManufacturingPlanResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmRouting953", "SFEfrmManufacturingPlan822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.updateManufacturingPlan(request);
                    RecordLockStatusDTO recordLockStatus = manufacturingPlanService.getRecordLockStatusForPlanUpdate(request.getPlanNumber(), request.getBusinessUnit());
                    ManufacturingPlanDTO manufacturingPlanDTO = (ManufacturingPlanDTO) recordLockStatus.getAdditionalInfo();
                    if(manufacturingPlanDTO.getPlanApprovalStatus().equals("NEW")) {
                        pushNotificationService.publish("PLAN-UPDATE" + request.getPlanNumber() + request.getBusinessUnit(), recordLockStatus);
                    }
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new SaveUpdateManufacturingPlanResponseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        
        return response;
    }

    @RequestMapping(value = "gd/saveUpdateManufacturingPlan", method = RequestMethod.PUT)
    public SaveUpdateManufacturingPlanResponseDTO saveUpdateManufacturingPlan(@RequestBody SaveUpdateManufacturingPlanRequestDTO request) {
        SaveUpdateManufacturingPlanResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmRouting953", "SFEfrmManufacturingPlan822"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.saveUpdateManufacturingPlan(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            response = new SaveUpdateManufacturingPlanResponseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }
    
    @RequestMapping(value = "gd/getManufacturingPlanQueryList", method = RequestMethod.PUT)
    public ManufacturingPlanQueryListResponseDTO getManufacturingPlanQueryList(@RequestBody QueryRequestDTO request) throws Throwable {
        ManufacturingPlanQueryListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmRouting953", "SFEfrmManufacturingPlan822"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.getManufacturingPlanQueryList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new ManufacturingPlanQueryListResponseDTO();
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "gd/getManufacturingPlan", method = RequestMethod.PUT)
    public ManufacturingPlanResponseDTO getManufacturingPlan(@RequestBody ManufacturingPlanRequestDTO request) throws Throwable {
        ManufacturingPlanResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmRouting953", "SFEfrmManufacturingPlan822", "SFEfrmSfeProcess822"};
        try {
            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.getManufacturingPlan(request);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new ManufacturingPlanResponseDTO();
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "gd/cancelManufacturingPlanRevision", method = RequestMethod.PUT)
    public CancelManufacturingaPlanResponseDTO cancelManufacturingPlanRevision(@RequestBody CancelManufacturingaPlanRequestDTO request) throws Throwable {
        CancelManufacturingaPlanResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmRouting953", "SFEfrmManufacturingPlan822"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.cancelManufacturingPlanRevision(request);
                    RecordLockStatusDTO recordLockStatus = manufacturingPlanService.getRecordLockStatusForPlanUpdate(request.getManufacturingPlan().getPlanNumber(), request.getBusinessUnit());
                    ManufacturingPlanDTO manufacturingPlanDTO = (ManufacturingPlanDTO) recordLockStatus.getAdditionalInfo();
                    if(manufacturingPlanDTO.getPlanApprovalStatus().equals("APPROVED")) {
                        pushNotificationService.publish("PLAN-UPDATE" + request.getManufacturingPlan().getPlanNumber() + request.getBusinessUnit(), recordLockStatus);
                    }
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            response = new CancelManufacturingaPlanResponseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }

    @RequestMapping(value = "gd/cancelChangeEvent", method = RequestMethod.PUT)
    public WorkInstChangeEventResponseDTO cancelChangeEvent(@RequestBody CancelChangeEventRequestDTO request) throws Throwable {
        WorkInstChangeEventResponseDTO response = null;
        //this end-point is not being called from front-end
        try{
            if(request != null && request.validate()) {
                response = manufacturingPlanService.cancelChangeEvent(request);
                if(response.getApprovedWorkOrders() != null) {
                    for(GWorkOrders wo: response.getApprovedWorkOrders()) {
                        publishWorkOrderApprovedNotification(wo, null, false);
                    }
                }
            }
        } catch(Exception e) {
            response = new WorkInstChangeEventResponseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }
    
    @RequestMapping(value = "gd/applyPriorReleasedManufacturingPlan", method = RequestMethod.PUT)
    public ApplyPriorManufacturingPlanResponseDTO applyPriorReleasedManufacturingPlan(@RequestBody ApplyPriorManufacturingPlanRequestDTO request) throws Throwable {
        ApplyPriorManufacturingPlanResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmRouting953", "SFEfrmManufacturingPlan822"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.applyPriorReleasedManufacturingPlan(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            response = new ApplyPriorManufacturingPlanResponseDTO();
            String errorMessage = e.getMessage() != null ? e.getMessage() : e.getClass().getName() + ": " + e.toString();
            response.setMessage(errorMessage);
            logger.error("Error in applyPriorReleasedManufacturingPlan: " + errorMessage, e);
        }
        return response;
    }
    
    @RequestMapping(value = "gd/getSpecificInstructiosForPlan", method = RequestMethod.PUT)
    public GetSpecificInstructiosForPlanResponseDTO getSpecificInstructiosForPlan(@RequestBody GetSpecificInstructiosForPlanRequestDTO request) {
        GetSpecificInstructiosForPlanResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmSnSpecInstruct828", "SNfrmSnSpecInstruct218"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.getSpecificInstructiosForPlan(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            response = new GetSpecificInstructiosForPlanResponseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }
    
    @RequestMapping(value = "gd/addOperationCodeToPlan", method = RequestMethod.PUT)
    public AddOperationCodeToPlanResponseDTO addOperationCodeToPlan(@RequestBody AddOperationCodeToPlanRequestDTO request) {
        AddOperationCodeToPlanResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmGOperation828", "MDfrmOperation953"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.addOperationCodeToPlan(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            response = new AddOperationCodeToPlanResponseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }
    
    @RequestMapping(value = "gd/getGPlanApprovalList", method = RequestMethod.PUT)
    public GPlanApprListResponseDTO getGPlanAprrovalList (@RequestBody GPlanApprListRequestDTO request){
        GPlanApprListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmRouting953", "SFEfrmManufacturingPlan822"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.getGPlanApprovalList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e){
            response = new GPlanApprListResponseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }
    
    @RequestMapping(value = "gd/getSummaryChangesForPlan", method = RequestMethod.PUT)
    public GetSummeryChagesForPlanResponseDTO getSummaryChangesForPlan(@RequestBody GetSummeryChagesForPlanRequestDTO request) {
        GetSummeryChagesForPlanResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmRouting953", "SFEfrmManufacturingPlan822"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.getSummaryChangesForPlan(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            response = new GetSummeryChagesForPlanResponseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }
    
    @RequestMapping(value = "gd/createUpdatePlanApprovals", method = RequestMethod.PUT)
    public CreateUpdatePlanApprovalRequestDTO createUpdatePlanApprovals(@RequestBody CreateUpdatePlanApprovalRequestDTO request) throws Throwable{
        CreateUpdatePlanApprovalRequestDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmRouting953", "SFEfrmManufacturingPlan822", "SFEfrmSnSpecInstruct828", "MDfrmWorkOrder953", "SFEfrmGOperation828", "SFEfrmGWorkOrders822"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.createUpdatePlanApprovals(request);
                    if ((request.getApprovalList().size() > 0 && request.getApprovalList().get(0).getPlanItem().equals("WORK ORDER")) &&
                            "APPROVED".equals(response.getPlanApprovalStatus())) {
                        WorkOrderRequestDTO workOrderRequest = new WorkOrderRequestDTO();
                        workOrderRequest.setWorkOrder(request.getWorkOrder());
                        workOrderRequest.setBusinessUnit(request.getBusinessUnit());
                        GWorkOrders wo = workOrderService.getWorkOrder(workOrderRequest).getWorkOrder();
                        publishWorkOrderApprovedNotification(wo, response.getStepsChangedUnderLatestChangeEvent(), false);
                        if (response.getUpdatedChildWorkOrders() != null) {
                            for (GWorkOrders childWo : response.getUpdatedChildWorkOrders()) {
                                publishWorkOrderApprovedNotification(childWo, response.getStepsChangedUnderLatestChangeEvent(), true);
                            }
                        }
                    }
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Throwable e){
            response = new CreateUpdatePlanApprovalRequestDTO();
            response.setMessage(StringUtils.isBlank(e.getMessage()) ? e.getClass().getName() : e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }
    
    @RequestMapping(value = "gd/sortPlanApprovals", method = RequestMethod.PUT)
    public CreateUpdatePlanApprovalRequestDTO sortPlanApprovals(@RequestBody CreateUpdatePlanApprovalRequestDTO request){
        CreateUpdatePlanApprovalRequestDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmRouting953", "SFEfrmManufacturingPlan822", "SFEfrmSnSpecInstruct828", "MDfrmWorkOrder953", "SFEfrmGOperation828", "SFEfrmGWorkOrders822"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.sortPlanApprovals(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e){
            response = new CreateUpdatePlanApprovalRequestDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }
    
    @RequestMapping(value = "gd/saveUpdateApprovalComments", method = RequestMethod.PUT)
    public SavePlanApprovalCommentsRequestDTO saveUpdateApprovalComments(@RequestBody SavePlanApprovalCommentsRequestDTO request){
        SavePlanApprovalCommentsRequestDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmRouting953", "SFEfrmManufacturingPlan822", "SFEfrmSnSpecInstruct828", "MDfrmWorkOrder953", "SFEfrmGOperation828", "SFEfrmGWorkOrders822"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.saveUpdateApprovalComments(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e){
            response = new SavePlanApprovalCommentsRequestDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }

    @RequestMapping(value = "gd/readyForApproval", method = RequestMethod.PUT)
    public UpdateReadyForApprovalStatusResponseDTO UpdateReadyForApprovalStatus(@RequestBody UpdateReadyForApprovalStatusRequestDTO request) throws Throwable {
        UpdateReadyForApprovalStatusResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmRouting953", "SFEfrmManufacturingPlan822", "SFEfrmSnSpecInstruct828", "MDfrmWorkOrder953", "SFEfrmGOperation828", "SFEfrmGWorkOrders822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    if ("PLAN HEADER".equals(request.getPlanItem())) {
                        response = manufacturingPlanService.updateReadyForApprovalStatusForPlanHeader(request);
                        RecordLockStatusDTO recordLockStatus = manufacturingPlanService.getRecordLockStatusForPlanUpdate(request.getPlanNumber(), request.getBusinessUnit());
                        ManufacturingPlanDTO manufacturingPlanDTO = (ManufacturingPlanDTO) recordLockStatus.getAdditionalInfo();
                        if(!manufacturingPlanDTO.getPlanApprovalStatus().equals("NEW")) {
                            pushNotificationService.publish("PLAN-UPDATE" + request.getPlanNumber() + request.getBusinessUnit(), recordLockStatus);
                        }
                    } else {
                        response = manufacturingPlanService.UpdateReadyForApprovalStatus(request);
                    }
                    if (request.getPlanItem().equals("WORK ORDER") && "APPROVED".equals(response.getgWorkOrderResponse().getPlanApprovalStatus())) {
                        publishWorkOrderApprovedNotification(response.getgWorkOrderResponse(), response.getStepsChangedUnderLatestChangeEvent(), false);
                        if (response.getUpdatedChildWorkOrders() != null) {
                            for (GWorkOrders wo : response.getUpdatedChildWorkOrders()) {
                                publishWorkOrderApprovedNotification(wo, response.getStepsChangedUnderLatestChangeEvent(), true);
                            }
                        }
                    }
                    manufacturingPlanService.applyApprovalToWOs(request, response);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        }catch(Exception e) {
            response = new UpdateReadyForApprovalStatusResponseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }

    @RequestMapping(value = "gd/cancelPlanApproval", method = RequestMethod.PUT)
    public BaseDTO cancelPlanApproval(@RequestBody CancelPlanApprovalRequestDTO request) throws Throwable {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmRouting953", "SFEfrmManufacturingPlan822", "SFEfrmSnSpecInstruct828", "MDfrmWorkOrder953", "SFEfrmGOperation828", "SFEfrmGWorkOrders822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.cancelPlanApproval(request);
                    if ("PLAN HEADER".equals(request.getPlanItem())) {
                        RecordLockStatusDTO recordLockStatus = manufacturingPlanService.getRecordLockStatusForPlanUpdate(request.getPlanNumber(), request.getBusinessUnit());
                        ManufacturingPlanDTO manufacturingPlanDTO = (ManufacturingPlanDTO) recordLockStatus.getAdditionalInfo();
                        if(manufacturingPlanDTO.getPlanApprovalStatus().equals("NEW")) {
                            pushNotificationService.publish("PLAN-UPDATE" + request.getPlanNumber() + request.getBusinessUnit(), recordLockStatus);
                        }
                    }
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        }catch(Exception e) {
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }

    @RequestMapping(value ="gd/getMfgPlanByNumberAndRevision", method = RequestMethod.PUT)
    public SavePlanApprovalCommentsRequestDTO getMfgPlanByNumberAndRevision(@RequestBody MfgPlanApplyRoutingStepsRequestDTO request){
        SavePlanApprovalCommentsRequestDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmRouting953", "SFEfrmManufacturingPlan822", "MDfrmOperation953", "SFEfrmGOperation828", "SFEfrmSnSpecInstruct828",
                "SFEfrmGWorkOrders822"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.getMfgPlanByNumberAndRevision(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        }catch(Exception e) {
            response = new SavePlanApprovalCommentsRequestDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }
    
    @RequestMapping(value ="gd/getSpecificInstructionBySn", method = RequestMethod.PUT)
    public SavePlanApprovalCommentsRequestDTO getSpecificInstructionBySn(@RequestBody MfgPlanApplyRoutingStepsRequestDTO request){
        SavePlanApprovalCommentsRequestDTO response = null;
        //this end-point is not being called from front-end
        try{
            if(request != null && request.validate()) {
                response = manufacturingPlanService.getSpecificInstructionBySn(request);
            }
        }catch(Exception e) {
            response = new SavePlanApprovalCommentsRequestDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }
    
    @RequestMapping(value ="gd/getOperationCodeByPlanAndOperation", method = RequestMethod.PUT)
    public SavePlanApprovalCommentsRequestDTO getOperationCodeByPlanAndOperation(@RequestBody MfgPlanApplyRoutingStepsRequestDTO request){
        SavePlanApprovalCommentsRequestDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmGOperation828", "MDfrmOperation953", "SNfrmSnSpecInstruct218","SFEfrmSnSpecInstruct828"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.getOperationCodeByPlanAndOperation(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        }catch(Exception e) {
            response = new SavePlanApprovalCommentsRequestDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }
    
    @RequestMapping(value ="gd/getManufacturingPlanForDashBoard", method = RequestMethod.PUT)
    public ManufacturingPlanQueryListResponseDTO getManufacturingPlanForDashBoard(@RequestBody MfgPlanforDashboardRequestDTO request) {
        ManufacturingPlanQueryListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmRouting953", "SFEfrmManufacturingPlan822"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.getManufacturingPlanForDashBoard(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        }catch(Exception e) {
            response = new ManufacturingPlanQueryListResponseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }
    
    @RequestMapping(value ="gd/getManufacturingPlanAuditList", method = RequestMethod.PUT)
    public ManufacturingPlanAuditTrailResponseDTO getManufacturingPlanAuditList(@RequestBody ManufacturingPlanAuditTrailRequestDTO request) {
        ManufacturingPlanAuditTrailResponseDTO response = new ManufacturingPlanAuditTrailResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmRouting953", "SFEfrmManufacturingPlan822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.getManufacturingPlanAuditList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }

    @RequestMapping(value = "gd/getManufacturingPlanReport", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> getManufacturingPlanReport(@RequestBody GetManufacturingPlanReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmRouting953", "SFEfrmManufacturingPlan822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    ReportResponseDTO attachment = manufacturingPlanService.generateManufacturingPlanReport(req);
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
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }

    @RequestMapping(value = "gd/copyStepsToWorkOrder", method = RequestMethod.PUT)
    public SaveWorkOrderResponseDTO copyStepsToWorkOrder(@RequestBody CopyStepsToWorkOrderRequestDTO request) {
        SaveWorkOrderResponseDTO response = new SaveWorkOrderResponseDTO();
        //this end-point is not being called from front-end
        try {
            if (request != null && request.validate()) {
                response = manufacturingPlanService.copyStepsToWorkOrder(request);
            }
        } catch (Throwable e) {
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }

    private void publishWorkOrderApprovedNotification(GWorkOrders workOrder, List<WorkOrderOperationStepModifiedResponseDTO> updatedSteps,
                                                      boolean updateWithCurrentLogin) throws Exception {
        String businessUnit = workOrder.getBusinessUnit();
        WorkOrderUpdateNotificationDTO payload = new WorkOrderUpdateNotificationDTO();
        payload.setWorkOrderInfo(workOrder);
        payload.setAuthorInfo(userInfo);
        payload.setForApprStatus(true);
        payload.setWorkOrderRevision(workOrder.getWorkOrderRevision());
        if(updatedSteps != null) {
            List<WorkOrderOperationStepModifiedResponseDTO> clonedUpdatedSteps = new ArrayList<>();
            for (WorkOrderOperationStepModifiedResponseDTO step : updatedSteps) {
                WorkOrderOperationStepModifiedResponseDTO clonedStep = new WorkOrderOperationStepModifiedResponseDTO();
                PropertyHelper.copyProperties(step, clonedStep);
                if(updateWithCurrentLogin) {
                    clonedStep.setLoginId(userInfo.getLoginId());
                    clonedStep.setFirstName(userInfo.getFirstName());
                    clonedStep.setLastName(userInfo.getLastName());
                }
                clonedUpdatedSteps.add(clonedStep);
            }
            payload.setUpdatedSteps(clonedUpdatedSteps);
        }
        logger.info("Payload is :" + payload);
        pushNotificationService.publish(businessUnit, payload);
    }

    @RequestMapping(value = "gd/getPlanAssociatedLockedRecordsStatus", method = RequestMethod.PUT)
    public ManufacturingPlanResponseDTO getPlanAssociatedLockedRecordsStatus(@RequestBody ManufacturingPlanRequestDTO request) throws Throwable {
        ManufacturingPlanResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmRouting953", "SFEfrmManufacturingPlan822"};
        try {
            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.getPlanAssociatedLockedRecordsStatus(request);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new ManufacturingPlanResponseDTO();
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "gd/getLatestManufacturingPlan", method = RequestMethod.PUT)
    public SaveUpdateManufacturingPlanResponseDTO getLatestManufacturingPlan(@RequestBody ManufacturingPlanRequestDTO request) throws Throwable {
        SaveUpdateManufacturingPlanResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmRouting953", "SFEfrmManufacturingPlan822"};
        try {
            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = manufacturingPlanService.getLatestManufacturingPlan(request);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveUpdateManufacturingPlanResponseDTO();
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
