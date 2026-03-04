// LINT_TAG 8434A9C1FA85B30943508741328704397B09F7D5AD5E19D4754412AA76C2FDF4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.aspect.LoggableList;
import com.tiptech.tipqadatamodel.aspect.LoggableProcessScreen;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.ChPwadminResponseDTO;
import com.tiptech.tipqadatamodel.dto.ChSerialProductDTO;
import com.tiptech.tipqadatamodel.dto.ChSerialProductListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ChListingReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.ComplaintCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetChVoidComplaintRequestDTO;
import com.tiptech.tipqadatamodel.dto.ProductGroupListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ProductSubgroupListRequestDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ApprovalGroupResponseDTO;
import com.tiptech.tipqaservices.dto.BusinessUnitOnlyRequestDTO;
import com.tiptech.tipqaservices.dto.CHApprovalCommentsRequestDTO;
import com.tiptech.tipqaservices.dto.CHApprovalCommentsResponseDTO;
import com.tiptech.tipqaservices.dto.ChActionHistoryResponseDTO;
import com.tiptech.tipqaservices.dto.ChApprovalGroupListRequestDTO;
import com.tiptech.tipqaservices.dto.ChApprovalGroupListResp;
import com.tiptech.tipqaservices.dto.ChApprovalsListRequestDTO;
import com.tiptech.tipqaservices.dto.ChApprovalsListResponseDTO;
import com.tiptech.tipqaservices.dto.ChBaseDTO;
import com.tiptech.tipqaservices.dto.ChCcaListDTO;
import com.tiptech.tipqaservices.dto.ChClosureListDTO;
import com.tiptech.tipqaservices.dto.ChCreateAndUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ChEscalationListRequestDTO;
import com.tiptech.tipqaservices.dto.ChEscalationListResponseDTO;
import com.tiptech.tipqaservices.dto.ChEscalationUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ChEscalationUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ChEvaluationListDTO;
import com.tiptech.tipqaservices.dto.ChLetterListRequestDTO;
import com.tiptech.tipqaservices.dto.ChLetterListResp;
import com.tiptech.tipqaservices.dto.ChLetterReportRequestDTO;
import com.tiptech.tipqaservices.dto.ChListResponseDTO;
import com.tiptech.tipqaservices.dto.ChPersonListRequestDTO;
import com.tiptech.tipqaservices.dto.ChPersonListResp;
import com.tiptech.tipqaservices.dto.ChProcessReportListRequestDTO;
import com.tiptech.tipqaservices.dto.ChProcessReportListResponseDTO;
import com.tiptech.tipqaservices.dto.ChProcessReportRequestDTO;
import com.tiptech.tipqaservices.dto.ChProcessReportUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ChProcessReportUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.ChProcessToNextStatusRequestDTO;
import com.tiptech.tipqaservices.dto.ChProcessToNextStatusResponseDTO;
import com.tiptech.tipqaservices.dto.ChProductComplaintListDTO;
import com.tiptech.tipqaservices.dto.ChRecordGetRequestDTO;
import com.tiptech.tipqaservices.dto.ChReverseRequestDTO;
import com.tiptech.tipqaservices.dto.ChSerialEvaluationListResponseDTO;
import com.tiptech.tipqaservices.dto.ChSerialMasterListResponseDTO;
import com.tiptech.tipqaservices.dto.ChSerialProductListDTO;
import com.tiptech.tipqaservices.dto.ChSortApprovalRequestDTO;
import com.tiptech.tipqaservices.dto.ChToRelationReportRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeListRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeReportListsResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeSaveUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeToApprovalGroupDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToApprovalGroupListRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToApprovalGroupListResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeToApprovalGroupSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToCaTypeListRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToCaTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeToCaTypeSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToCaTypeSaveUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeToCauseCodeDeleteDTO;
import com.tiptech.tipqaservices.dto.ChTypeToCauseCodeListRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToCauseCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeToCauseCodeSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToComplaintDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToComplaintListRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToComplaintListResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeToComplaintSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProcessReportTypeDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProcessReportTypeListRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProcessReportTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProcessReportTypeSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProcessReportTypeSaveUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProductGroupDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProductGroupListRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProductGroupListResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProductGroupSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProductSubgroupDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProductSubgroupListRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProductSubgroupListResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProductSubgroupSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProgramDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProgramListRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProgramListResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeToProgramSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToSourceDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToSourceListRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeToSourceListResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeToSourceSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ComplaintCleanupRequestDTO;
import com.tiptech.tipqaservices.dto.ComplaintCodeForChTypeRequestDTO;
import com.tiptech.tipqaservices.dto.ComplaintHandlingDTO;
import com.tiptech.tipqaservices.dto.GetChLetterTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.GetChVoidComplaintResponsetDTO;
import com.tiptech.tipqaservices.dto.ProductGroupListResponseDTO;
import com.tiptech.tipqaservices.dto.ProductGroupUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ProductGroupUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ProductSubgroupListResponseDTO;
import com.tiptech.tipqaservices.dto.ProductSubgroupUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ProductSubgroupUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ReassignChRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignChResponseDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateChLetterTypeRequestDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateChLetterTypeResponseDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.dto.ValidateSerialAllotmentResponseDTO;
import com.tiptech.tipqaservices.dto.ValidateCustomerPartRelationRequestDTO;
import com.tiptech.tipqaservices.dto.ValidateCustomerPartRelationResponseDTO;
import com.tiptech.tipqaservices.dto.VoidChIdentificationStatusRequestDTO;
import com.tiptech.tipqaservices.service.ComplaintHandlingReportService;
import com.tiptech.tipqaservices.service.ComplaintHandlingService;
import com.tiptech.tipqaservices.service.RecordLockingService;
import com.tiptech.tipqaservices.service.UserService;
import com.tiptech.tipqaservices.service.ValidationService;
import com.tiptech.tipqaweb.service.PushNotificationService;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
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

import jakarta.servlet.ServletContext;
import jakarta.servlet.http.HttpServletRequest;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;

@RestController(value = "ComplaintHandlingController")
public class ComplaintHandlingController {
    
    final static Logger logger = LogManager.getLogger(ComplaintHandlingController.class);
    
    @Autowired
    private ComplaintHandlingService complaintHandlingService;

    @Autowired
    private ComplaintHandlingReportService complaintHandlingReportService;
    
    @Autowired
    private RecordLockingService recordLockingService;
    
    @Autowired
    private UserService userService;
    
    @Autowired
    private ServletContext context;
    
    @Autowired
    private PushNotificationService pushNotificationService;

    @Autowired
    private HttpSession httpSession;

    @Autowired
    private ValidationService validationService;

    @RequestMapping(value = "/ch/createOrUpdate", method = RequestMethod.PUT)
    public @ResponseBody
    ChCreateAndUpdateRequestDTO createOrUpdateNc(@RequestBody ChCreateAndUpdateRequestDTO req) {
        ChCreateAndUpdateRequestDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChProcess502"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = complaintHandlingService.createOrUpdateCh(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChCreateAndUpdateRequestDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @LoggableList
    @RequestMapping(value = "/ch/queryChList", method = RequestMethod.PUT)
    public ChListResponseDTO queryListCh(@RequestBody QueryRequestDTO request) {
        logger.debug("queryListCh start: " + Long.toString(System.currentTimeMillis()));
        ChListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChProcess502"};
        try {
//            if (request != null && request.validate()) {  //TODO - Remove
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = complaintHandlingService.queryListCh(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
//            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ChListResponseDTO();
            String message = StringUtils.isNotBlank(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        logger.debug("queryListNc end: " + Long.toString(System.currentTimeMillis()));
        
        return response;
    }
    
    @RequestMapping(value = "ch/pwAdmin", method = RequestMethod.PUT)
    public @ResponseBody ChPwadminResponseDTO getPwAdmin(@RequestBody pwAdminRequestDTO req) {
        ChPwadminResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChProcess502", "ACfrmGMotd326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = complaintHandlingService.getPwadmin(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChPwadminResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @LoggableProcessScreen
    @RequestMapping(value = "/ch/get", method = RequestMethod.PUT)
    public @ResponseBody ComplaintHandlingDTO getChRecord(@RequestBody ChRecordGetRequestDTO aRequest) {
        ComplaintHandlingDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChProcess502", "CHtsApprovals503", "CHtsCause503", "CHtsClosure503", "CHtsEvaluation503", "CHtsProduct503", "CHtsComplaint503"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = complaintHandlingService.getChRecord(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ComplaintHandlingDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ch/checkIdentification", method = RequestMethod.PUT)
    public @ResponseBody
    SuccessDTO checkIdentification(@RequestBody ChRecordGetRequestDTO aRequest) {
        SuccessDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChStandardLetterRpt504", "CHfrmChListingRpt504", "CHfrmChParetoRpt504", "CHfrmChRelaChToCaRpt504","CHfrmChRelaChToNcRpt504"};

        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = complaintHandlingService.checkIdentification(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SuccessDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/ch/Lock", method = RequestMethod.PUT)
    public @ResponseBody RecordLockingResponseDTO lockChRecord(@RequestBody ChRecordGetRequestDTO aRequest) {
        RecordLockingResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChProcess502", "CHtsApprovals503", "CHtsCause503", "CHtsClosure503", "CHtsEvaluation503", "CHtsProduct503", "CHtsComplaint503"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = recordLockingService.lockRecord(aRequest.getChsn(), "CH", aRequest.getLoginId(), aRequest.getBusinessUnit(), false);
                    if (response.isSuccess()) {
                        pushNotificationService.publish("CH" + aRequest.getChsn() + aRequest.getBusinessUnit(), response.getLockStatus());
                    }
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RecordLockingResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/ch/Unlock", method = RequestMethod.PUT)
    public @ResponseBody RecordLockingResponseDTO unlockChRecord(@RequestBody ChRecordGetRequestDTO aRequest) {
        RecordLockingResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChProcess502", "CHtsApprovals503", "CHtsCause503", "CHtsClosure503", "CHtsEvaluation503", "CHtsProduct503", "CHtsComplaint503"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = recordLockingService.unLockRecord(aRequest.getChsn(), "CH", aRequest.getLoginId(), aRequest.getBusinessUnit());
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RecordLockingResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/ch/ApprovalsList", method = RequestMethod.PUT)
    public @ResponseBody ChApprovalsListResponseDTO getChApprovalsList(@RequestBody ChApprovalsListRequestDTO req) {
        ChApprovalsListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHtsApprovals503"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = complaintHandlingService.getChApprovals(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChApprovalsListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ch/actionHistory", method = RequestMethod.PUT)
    public @ResponseBody ChActionHistoryResponseDTO getChActionHistoryList(@RequestBody ChBaseDTO req) {
        ChActionHistoryResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChProcess502"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = complaintHandlingService.getChActionHistoryList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChActionHistoryResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ch/getChTypes", method = RequestMethod.PUT)
    public @ResponseBody ChTypeListResponseDTO getChTypes(@RequestBody ChTypeRequestDTO req) {
        ChTypeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChEscalation508", "CHfrmChProcess502"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = complaintHandlingService.getChTypesToCreate(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChTypeListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ch/saveProductComplaint", method = RequestMethod.PUT)
    public @ResponseBody
    ChProductComplaintListDTO saveChProductComplaint(@RequestBody ChProductComplaintListDTO req) {
        ChProductComplaintListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChProcess502", "CHtsProduct503", "CHtsComplaint503"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = complaintHandlingService.saveChProductComplaint(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChProductComplaintListDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ch/saveEvaluation", method = RequestMethod.PUT)
    public @ResponseBody
    ChEvaluationListDTO saveEvaluation(@RequestBody ChEvaluationListDTO req) {
        ChEvaluationListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChProcess502", "CHtsEvaluation503"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = complaintHandlingService.saveChEvaluation(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChEvaluationListDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ch/saveChCca", method = RequestMethod.PUT)
    public @ResponseBody
    ChCcaListDTO saveChCca(@RequestBody ChCcaListDTO req) {
        ChCcaListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHtsCause503"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = complaintHandlingService.saveChCca(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChCcaListDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ch/saveChClosure", method = RequestMethod.PUT)
    public @ResponseBody
    ChClosureListDTO saveChClosure(@RequestBody ChClosureListDTO req) {
        ChClosureListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHtsClosure503"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = complaintHandlingService.saveChClosure(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChClosureListDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/validateSerialAllotment", method = RequestMethod.PUT)
    public @ResponseBody
    ValidateSerialAllotmentResponseDTO validateSerialAllotment(@RequestBody ChBaseDTO req) {
        ValidateSerialAllotmentResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHtsProduct503", "CHtsComplaint503"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = complaintHandlingService.validateSerialAllotment(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            response = new ValidateSerialAllotmentResponseDTO();
            logger.error(ex.getMessage(), ex);
            response.setMessage(ex.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ch/getChSerialMasterFromChSerialProduct", method = RequestMethod.PUT)
    public @ResponseBody
    ChSerialMasterListResponseDTO getChSerialMasterFromChSerialProduct(@RequestBody ChSerialProductDTO req) {
        ChSerialMasterListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHtsProduct503", "CHtsComplaint503"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = complaintHandlingService.getChSerialMasterFromChSerialProduct(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChSerialMasterListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ch/getChSerialMasterFromChSerialEvaluation", method = RequestMethod.PUT)
    public @ResponseBody
    ChSerialEvaluationListResponseDTO getChSerialMasterFromChSerialEvaluation(@RequestBody ChSerialProductDTO req) {
        ChSerialEvaluationListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHtsProduct503", "CHtsComplaint503", "CHtsEvaluation503", "CHtsClosure503", "CHtsCause503"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = complaintHandlingService.getChSerialMasterFromChSerialEvaluation(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChSerialEvaluationListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
     @RequestMapping(value = "/ch/getSerialProduct", method = RequestMethod.PUT)
    public @ResponseBody
    ChSerialProductListResponseDTO getSerialProduct(@RequestBody ChSerialProductDTO req) {
        ChSerialProductListResponseDTO response = null;
         Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
         String[] menuAccessMapValues = {"CHfrmChProcess502"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = complaintHandlingService.getChSerialProduct(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChSerialProductListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ch/saveChSerialProduct", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO saveChSerialProduct(@RequestBody ChSerialProductListDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHtsProduct503", "CHtsComplaint503"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = complaintHandlingService.saveChSerialProductPerLetterPerTracebility(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ch/deleteChSerialProduct", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO deleteChSerialProduct(@RequestBody ChSerialProductListDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHtsProduct503", "CHtsComplaint503"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = complaintHandlingService.deleteChSerialProductPerLetterPerTracebility(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ch/reassigComplaint", method = RequestMethod.PUT)
    public @ResponseBody
    ReassignChResponseDTO reassignNc(@RequestBody ReassignChRequestDTO request) {
        ReassignChResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChProcess502", "CHtsApprovals503"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.reassignComplaint(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ReassignChResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/ch/updateChSerialEvaluation", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO updateChSerialEvaluation(@RequestBody ChSerialEvaluationListResponseDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChProcess502"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = complaintHandlingService.saveChSerialEvaluation(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ch/reverse", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO reverseNc(@RequestBody ChReverseRequestDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChProcess502"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    RecordLockingResponseDTO lockRes = recordLockingService.lockRecord(req.getChsn(), "CH", req.getLoginId(), req.getBusinessUnit(), false);
                    if (lockRes.isSuccess()) {
                        pushNotificationService.publish("CH" + req.getChsn() + req.getBusinessUnit(), lockRes.getLockStatus());
                    } else {
                        response = new BaseDTO();
                        response.setMessage("UNABLE_TO_GET_LOCK");
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                        return response;
                    }

                    response = complaintHandlingService.reverseCh(req);

                    lockRes = recordLockingService.unLockRecord(req.getChsn(), "CH", req.getLoginId(), req.getBusinessUnit());
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ch/getComplaintCodeBasedOnChTypeForCh", method = RequestMethod.PUT)
    public @ResponseBody
    ComplaintCodeListResponseDTO getComplaintCodeBasedOnChTypeForCh(@RequestBody ComplaintCodeForChTypeRequestDTO req) {
        ComplaintCodeListResponseDTO response = null;
        //This end-point is not being called from the front-end
        try {
            if (req != null && req.validate()) {
                response = complaintHandlingService.getComplaintCodeBasedOnChType(req);
            }
        } catch (Exception e) {
            response = new ComplaintCodeListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ch/letterList", method = RequestMethod.PUT)
    public @ResponseBody
    ChLetterListResp getComplaintLetterList(@RequestBody ChLetterListRequestDTO req) {
        ChLetterListResp response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHtsProduct503", "CHtsComplaint503", "CHtsEvaluation503", "CHtsClosure503"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = complaintHandlingService.getChLetterList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChLetterListResp();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ch/getNextStatusAssignTo", method = RequestMethod.PUT)
    public @ResponseBody ApprovalGroupResponseDTO getNextStatusAssignTo(@RequestBody ChProcessToNextStatusRequestDTO req) {
        ApprovalGroupResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHtsApprovals503", "CHtsCause503", "CHtsEvaluation503", "CHtsProduct503", "CHtsComplaint503"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = complaintHandlingService.getNextStatusAssignTo(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ApprovalGroupResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ch/processToNextState", method = RequestMethod.PUT)
    public @ResponseBody
    ChProcessToNextStatusResponseDTO processToNextNcState(@RequestBody ChProcessToNextStatusRequestDTO req) {
        logger.info("[CH Process] Received processToNextNcState request for CHSN: {}", req != null ? req.getChsn() : "null");
        ChProcessToNextStatusResponseDTO response = null;
        RecordLockingResponseDTO lockRes = null;
        boolean lockAcquired = false;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHtsApprovals503", "CHtsCause503", "CHtsClosure503", "CHtsEvaluation503", "CHtsComplaint503", "CHtsProduct503", "CHfrmChProcess502"};

        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    logger.info("[CH Process] Attempting to acquire lock for CHSN: {}", req.getChsn());
                    lockRes = recordLockingService.lockRecord(req.getChsn(), "CH", req.getLoginId(), req.getBusinessUnit(), false);

                    if (lockRes.isSuccess()) {
                        lockAcquired = true;
                        logger.info("[CH Process] Lock acquired successfully for CHSN: {}", req.getChsn());
                        pushNotificationService.publish("CH" + req.getChsn() + req.getBusinessUnit(), lockRes.getLockStatus());

                        logger.info("[CH Process] Calling complaintHandlingService.processToNextState for CHSN: {}", req.getChsn());
                        response = complaintHandlingService.processToNextState(req);
                        logger.info("[CH Process] Service call completed for CHSN: {}", req.getChsn());
                    } else {
                        logger.error("[CH Process] Failed to acquire lock for CHSN: {}", req.getChsn());
                        response = new ChProcessToNextStatusResponseDTO();
                        response.setMessage("UNABLE_TO_GET_LOCK");
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                        return response;
                    }
                }
            } else {
                logger.error("[CH Process] Unauthorized access attempt for CHSN: {}", req != null ? req.getChsn() : "null");
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (IllegalArgumentException e) {
            logger.error("[CH Process] Invalid argument for CHSN: {}", req != null ? req.getChsn() : "null", e);
            response = new ChProcessToNextStatusResponseDTO();
            response.setMessage("INVALID_PROCESS_REQUEST: " + e.getMessage());
        } catch (Exception e) {
            response = new ChProcessToNextStatusResponseDTO();
            logger.error("[CH Process] Exception during processToNextState for CHSN: " + (req != null ? req.getChsn() : "null"), e);
            response.setMessage("UNEXPECTED_ERROR: " + e.getMessage());
        } finally {
            // Ensure lock is always released
            if (lockAcquired && req != null) {
                try {
                    logger.info("[CH Process] Releasing lock in finally block for CHSN: {}", req.getChsn());
                    recordLockingService.unLockRecord(req.getChsn(), "CH", req.getLoginId(), req.getBusinessUnit());
                    logger.info("[CH Process] Lock released successfully for CHSN: {}", req.getChsn());
                } catch (Exception unlockEx) {
                    logger.error("[CH Process] Failed to release lock in finally block for CHSN: {}", req.getChsn(), unlockEx);
                }
            }
        }

        return response;
    }

    @RequestMapping(value = "ch/getChLetterTypeList", method = RequestMethod.PUT)
    public GetChLetterTypeListResponseDTO getEventLocationList(@RequestBody BaseRequestDTO request) {
        GetChLetterTypeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChStandardLetter506", "CHfrmChStandardLetterRpt504"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.getChLetterTypeList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetChLetterTypeListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/ch/updateSaveChLetterType", method = RequestMethod.PUT)
    public SaveOrUpdateChLetterTypeResponseDTO updateSaveChLetterType(@RequestBody SaveOrUpdateChLetterTypeRequestDTO request) {
        SaveOrUpdateChLetterTypeResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChStandardLetter506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.updateSaveChLetterType(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveOrUpdateChLetterTypeResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/ch/getChProcessReportList", method = RequestMethod.PUT)
    public ChProcessReportListResponseDTO getChProcessReportList(@RequestBody ChProcessReportListRequestDTO reqquest) {
        ChProcessReportListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChProcessRptSetup506", "CHfrmChType506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (reqquest != null && reqquest.validate()) {
                    response = complaintHandlingService.getChProcessReportList(reqquest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChProcessReportListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ch/updateSaveChProcessReport", method = RequestMethod.PUT)
    public ChProcessReportUpdateSaveResponseDTO updateSaveChProcessReport(@RequestBody ChProcessReportUpdateSaveRequestDTO request) {
        ChProcessReportUpdateSaveResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChProcessRptSetup506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.updateSaveChProcessReport(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChProcessReportUpdateSaveResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ch/getChTypeList", method = RequestMethod.PUT)
    public ChTypeListResponseDTO getChTypeList(@RequestBody ChTypeListRequestDTO request) {
        ChTypeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChEscalation508", "CHfrmChType506"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.getChTypeList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            response = new ChTypeListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ch/getAllChTypeList", method = RequestMethod.PUT)
    public ChTypeListResponseDTO getAllChTypeList(@RequestBody ChTypeListRequestDTO request) {
        ChTypeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChListingRpt504", "CHfrmChParetoRpt504"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.getAllChTypeList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            response = new ChTypeListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/getChTypeHistory", method = RequestMethod.PUT)
    public ChTypeListResponseDTO getChTypeHistory(@RequestBody ChTypeListRequestDTO request) {
        ChTypeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.getChTypeHistory(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            response = new ChTypeListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/saveUpdateChType", method = RequestMethod.PUT)
    public ChTypeSaveUpdateResponseDTO saveUpdateChType(@RequestBody ChTypeSaveUpdateRequestDTO request) {
        ChTypeSaveUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.saveUpdateChType(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            response = new ChTypeSaveUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ch/deleteChType", method = RequestMethod.PUT)
    public BaseDTO deleteChType(@RequestBody ChTypeSaveUpdateRequestDTO request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.deleteChType(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ch/getChEscalationList", method = RequestMethod.PUT)
    public ChEscalationListResponseDTO getChEscalationList(@RequestBody ChEscalationListRequestDTO request) {
        ChEscalationListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChEscalation508"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.getChEscalationList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            response = new ChEscalationListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ch/chEscalationUpdate", method = RequestMethod.PUT)
    public ChEscalationUpdateResponseDTO chEscalationUpdate(@RequestBody ChEscalationUpdateRequestDTO request) {
        ChEscalationUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChEscalation508"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.chEscalationUpdate(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            response = new ChEscalationUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/getPersonList", method = RequestMethod.PUT)
    public @ResponseBody
    ChPersonListResp getChPersonList(@RequestBody ChPersonListRequestDTO req) {
        ChPersonListResp response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmViewPersonOrApprGrp508"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = complaintHandlingService.getChPersonList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChPersonListResp();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/getApprovalGroupList", method = RequestMethod.PUT)
    public @ResponseBody
    ChApprovalGroupListResp getChApprovalGroupList(@RequestBody ChApprovalGroupListRequestDTO req) {
        ChApprovalGroupListResp response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmViewPersonOrApprGrp508"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = complaintHandlingService.getChApprovalGroupList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChApprovalGroupListResp();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/getVoidComplaintList", method = RequestMethod.PUT)
    public GetChVoidComplaintResponsetDTO getVoidComplaintList(@RequestBody GetChVoidComplaintRequestDTO request) {
        GetChVoidComplaintResponsetDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChVoid508"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.getVoidComplaintList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new GetChVoidComplaintResponsetDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/voidChIdentificationStatus", method = RequestMethod.PUT)
    public BaseDTO voidChIdentificationStatus(@RequestBody VoidChIdentificationStatusRequestDTO request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChVoid508"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.voidChIdentificationStatus(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/getChTypeToCaTypeList", method = RequestMethod.PUT)
    public ChTypeToCaTypeListResponseDTO getChTypeToCaTypeList(@RequestBody ChTypeToCaTypeListRequestDTO request) {
        ChTypeToCaTypeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.getChTypeToCaTypeList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChTypeToCaTypeListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/saveUpdateChTypeToCaType", method = RequestMethod.PUT)
    public ChTypeToCaTypeSaveUpdateResponseDTO saveUpdateChTypeToCaType(@RequestBody ChTypeToCaTypeSaveUpdateRequestDTO request) {
        ChTypeToCaTypeSaveUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.saveUpdateChTypeToCaType(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChTypeToCaTypeSaveUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/deleteChTypeToCaType", method = RequestMethod.PUT)
    public BaseDTO deleteChTypeToCaType(@RequestBody ChTypeToCaTypeSaveUpdateRequestDTO request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.deleteChTypeToCaType(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChTypeToCaTypeSaveUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/getChTypeToCauseCodeList", method = RequestMethod.PUT)
    public ChTypeToCauseCodeListResponseDTO getChTypeToCauseCodeList(@RequestBody ChTypeToCauseCodeListRequestDTO request) {
        ChTypeToCauseCodeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.getChTypeToCauseCodeList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChTypeToCauseCodeListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/saveUpdateChTypeToCauseCode", method = RequestMethod.PUT)
    public ChTypeToCauseCodeListResponseDTO saveUpdateChTypeToCauseCode(@RequestBody ChTypeToCauseCodeSaveRequestDTO request) {
        ChTypeToCauseCodeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.saveUpdateChTypeToCauseCode(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChTypeToCauseCodeListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/deleteChTypeToCauseCode", method = RequestMethod.PUT)
    public BaseDTO deleteChTypeToCauseCode(@RequestBody ChTypeToCauseCodeDeleteDTO request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.deleteChTypeToCauseCode(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/getChTypeToApprovalGroupList", method = RequestMethod.PUT)
    public ChTypeToApprovalGroupListResponseDTO getChTypeToApprovalGroupList(@RequestBody ChTypeToApprovalGroupListRequestDTO request) {
        ChTypeToApprovalGroupListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.getChTypeToApprovalGroupList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChTypeToApprovalGroupListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/saveUpdateChTypeToApprovalGroup", method = RequestMethod.PUT)
    public ChTypeToApprovalGroupListResponseDTO saveUpdateChTypeToApprovalGroup(@RequestBody ChTypeToApprovalGroupSaveUpdateRequestDTO request) {
        ChTypeToApprovalGroupListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.saveUpdateChTypeToApprovalGroup(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChTypeToApprovalGroupListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/deleteChTypeToApprovalGroup", method = RequestMethod.PUT)
    public BaseDTO deleteChTypeToApprovalGroup(@RequestBody ChTypeToApprovalGroupDeleteRequestDTO request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.deleteChTypeToApprovalGroup(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/getChTypeToComplaintList", method = RequestMethod.PUT)
    public ChTypeToComplaintListResponseDTO getChTypeToComplaintList(@RequestBody ChTypeToComplaintListRequestDTO request) {
        ChTypeToComplaintListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.getChTypeToComplaintList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChTypeToComplaintListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/saveUpdateChTypeToComplaint", method = RequestMethod.PUT)
    public ChTypeToComplaintListResponseDTO saveUpdateChTypeToComplaint(@RequestBody ChTypeToComplaintSaveUpdateRequestDTO request) {
        ChTypeToComplaintListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.saveUpdateChTypeToComplaint(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChTypeToComplaintListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/deleteChTypeToComplaint", method = RequestMethod.PUT)
    public BaseDTO deleteChTypeToComplaint(@RequestBody ChTypeToComplaintDeleteRequestDTO request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.deleteChTypeToComplaint(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/getChTypeToSourceList", method = RequestMethod.PUT)
    public ChTypeToSourceListResponseDTO getChTypeToSourceList(@RequestBody ChTypeToSourceListRequestDTO request) {
        ChTypeToSourceListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.getChTypeToSourceList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChTypeToSourceListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/saveUpdateChTypeToSource", method = RequestMethod.PUT)
    public ChTypeToSourceListResponseDTO saveUpdateChTypeToSource(@RequestBody ChTypeToSourceSaveUpdateRequestDTO request) {
        ChTypeToSourceListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.saveUpdateChTypeToSource(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChTypeToSourceListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/deleteChTypeToSource", method = RequestMethod.PUT)
    public BaseDTO deleteChTypeToSource(@RequestBody ChTypeToSourceDeleteRequestDTO request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.deleteChTypeToSource(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/getChTypeToProgramList", method = RequestMethod.PUT)
    public ChTypeToProgramListResponseDTO getChTypeToProgramList(@RequestBody ChTypeToProgramListRequestDTO request) {
        ChTypeToProgramListResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.getChTypeToProgramList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChTypeToProgramListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/saveUpdateChTypeToProgram", method = RequestMethod.PUT)
    public ChTypeToProgramListResponseDTO saveUpdateChTypeToProgram(@RequestBody ChTypeToProgramSaveUpdateRequestDTO request) {
        ChTypeToProgramListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.saveUpdateChTypeToProgram(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChTypeToProgramListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/deleteChTypeToProgram", method = RequestMethod.PUT)
    public BaseDTO deleteChTypeToProgram(@RequestBody ChTypeToProgramDeleteRequestDTO request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.deleteChTypeToProgram(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/getChTypeToProductGroupList", method = RequestMethod.PUT)
    public ChTypeToProductGroupListResponseDTO getChTypeToProductGroupList(@RequestBody ChTypeToProductGroupListRequestDTO request) {
        ChTypeToProductGroupListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.getChTypeToProductGroupList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChTypeToProductGroupListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/saveUpdateChTypeToProductGroup", method = RequestMethod.PUT)
    public ChTypeToProductGroupListResponseDTO saveUpdateChTypeToProductGroup(@RequestBody ChTypeToProductGroupSaveUpdateRequestDTO request) {
        ChTypeToProductGroupListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.saveUpdateChTypeToProductGroup(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChTypeToProductGroupListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/deleteChTypeToProductGroup", method = RequestMethod.PUT)
    public BaseDTO deleteChTypeToProductGroup(@RequestBody ChTypeToProductGroupDeleteRequestDTO request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.deleteChTypeToProductGroup(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/getChTypeToProductSubgroupList", method = RequestMethod.PUT)
    public ChTypeToProductSubgroupListResponseDTO getChTypeToProductSubgroupList(@RequestBody ChTypeToProductSubgroupListRequestDTO request) {
        ChTypeToProductSubgroupListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.getChTypeToProductSubgroupList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChTypeToProductSubgroupListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/saveUpdateChTypeToProductSubgroup", method = RequestMethod.PUT)
    public ChTypeToProductSubgroupListResponseDTO saveUpdateChTypeToProductSubgroup(@RequestBody ChTypeToProductSubgroupSaveUpdateRequestDTO request) {
        ChTypeToProductSubgroupListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.saveUpdateChTypeToProductSubgroup(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChTypeToProductSubgroupListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/deleteChTypeToProductSubgroup", method = RequestMethod.PUT)
    public BaseDTO deleteChTypeToProductSubgroup(@RequestBody ChTypeToProductSubgroupDeleteRequestDTO request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.deleteChTypeToProductSubgroup(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/getChTypeToProcessReportTypeList", method = RequestMethod.PUT)
    public ChTypeToProcessReportTypeListResponseDTO getChTypeToProcessReportTypeList(
            @RequestBody ChTypeToProcessReportTypeListRequestDTO request) {
        ChTypeToProcessReportTypeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.getChTypeToProcessReportTypeList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChTypeToProcessReportTypeListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/saveUpdateChTypeToProcessReportType", method = RequestMethod.PUT)
    public ChTypeToProcessReportTypeSaveUpdateResponseDTO saveUpdateChTypeToProcessReportType(
            @RequestBody ChTypeToProcessReportTypeSaveUpdateRequestDTO request) {
        ChTypeToProcessReportTypeSaveUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.saveUpdateChTypeToProcessReportType(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChTypeToProcessReportTypeSaveUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ch/deleteChTypeToProcessReportType", method = RequestMethod.PUT)
    public BaseDTO deleteChTypeToProcessReportType(@RequestBody ChTypeToProcessReportTypeDeleteRequestDTO request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = complaintHandlingService.deleteChTypeToProcessReportType(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChTypeToCaTypeSaveUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ch/createOrUpdateApproval", method = RequestMethod.PUT)
    public @ResponseBody
    ChProcessToNextStatusResponseDTO createNewChApproval(@RequestBody ChProcessToNextStatusRequestDTO req) {
        ChProcessToNextStatusResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHtsApprovals503"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = complaintHandlingService.createNewChApproval(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChProcessToNextStatusResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ch/saveUpdateApprovalComments", method = RequestMethod.PUT)
    public @ResponseBody
    CHApprovalCommentsResponseDTO saveUpdateApprovalComments(@RequestBody CHApprovalCommentsRequestDTO req) {
        CHApprovalCommentsResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHtsApprovals503"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = complaintHandlingService.saveUpdateApprovalComments(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CHApprovalCommentsResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ch/sortApprovals", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO sortApprovals(@RequestBody ChSortApprovalRequestDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHtsApprovals503"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.getChApprList() != null) {
                    response = complaintHandlingService.sortApprovals(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ch/getProductGroupList", method = RequestMethod.PUT)
    public @ResponseBody
    ProductGroupListResponseDTO getProductGroupList(@RequestBody ProductGroupListRequestDTO req) {
        ProductGroupListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmProductGroup953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = complaintHandlingService.getProductGroupList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ProductGroupListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ch/saveUpdateProductGroup", method = RequestMethod.PUT)
    public @ResponseBody
    ProductGroupUpdateResponseDTO saveUpdateProductGroup(@RequestBody ProductGroupUpdateRequestDTO req) {
        ProductGroupUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmProductGroup953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = complaintHandlingService.saveUpdateProductGroup(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ProductGroupUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ch/getProductSubgroupList", method = RequestMethod.PUT)
    public @ResponseBody
    ProductSubgroupListResponseDTO getProductSubgroupList(@RequestBody ProductSubgroupListRequestDTO req) {
        ProductSubgroupListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmProductSubGroup953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = complaintHandlingService.getProductSubgroupList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ProductSubgroupListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ch/saveUpdateProductSubgroup", method = RequestMethod.PUT)
    public @ResponseBody
    ProductSubgroupUpdateResponseDTO saveUpdateProductSubgroup(@RequestBody ProductSubgroupUpdateRequestDTO req) {
        ProductSubgroupUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmProductSubGroup953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = complaintHandlingService.saveUpdateProductSubgroup(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ProductSubgroupUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ch/cleanup", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO chCleanup(@RequestBody ComplaintCleanupRequestDTO req, HttpServletRequest request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChProcess502"};
        if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
            try {
                if (req != null && req.validate() && req.getChRecord() != null) {
                    ChCreateAndUpdateRequestDTO saveReq = new ChCreateAndUpdateRequestDTO();
                    BeanUtils.copyProperties(req, saveReq);
                    complaintHandlingService.createOrUpdateCh(saveReq);
                }
            } catch (Exception e) {
                logger.error(e.getMessage(), e);
                response.setMessage(e.getMessage());
            }

            try {
                if (req != null && req.validate() && req.getChProductComplaint() != null) {
                    ChProductComplaintListDTO saveReq = new ChProductComplaintListDTO();
                    BeanUtils.copyProperties(req, saveReq);
                    complaintHandlingService.saveChProductComplaint(saveReq);
                }
            } catch (Exception e) {
                logger.error(e.getMessage(), e);
                response.setMessage(e.getMessage());
            }

            try {
                if (req != null && req.validate() && req.getChEvaluation() != null) {
                    ChEvaluationListDTO saveReq = new ChEvaluationListDTO();
                    BeanUtils.copyProperties(req, saveReq);
                    complaintHandlingService.saveChEvaluation(saveReq);
                }
            } catch (Exception e) {
                logger.error(e.getMessage(), e);
                response.setMessage(e.getMessage());
            }

            try {
                if (req != null && req.validate() && req.getCauseCorrectiveActions() != null) {
                    ChCcaListDTO saveReq = new ChCcaListDTO();
                    BeanUtils.copyProperties(req, saveReq);
                    complaintHandlingService.saveChCca(saveReq);
                }
            } catch (Exception e) {
                logger.error(e.getMessage(), e);
                response.setMessage(e.getMessage());
            }

            try {
                if (req != null && req.validate() && req.getChClosures() != null) {
                    ChClosureListDTO saveReq = new ChClosureListDTO();
                    BeanUtils.copyProperties(req, saveReq);
                    complaintHandlingService.saveChClosure(saveReq);
                }
            } catch (Exception e) {
                logger.error(e.getMessage(), e);
                response.setMessage(e.getMessage());
            }

            //Unlock the CA record
            try {
                if (req != null && req.validate()) {
                    recordLockingService.unLockRecord(req.getChsn(), "CH", req.getLoginId(), req.getBusinessUnit());
                }
            } catch (Exception e) {
                logger.error(e.getMessage(), e);
                response = new BaseDTO();
                response.setMessage(e.getMessage());
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }

            //Do logout
            try {
                if (req != null && req.validate()) {
                    UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
                    userLoginRequestDTO.setLoginId(req.getLoginId());
                    userLoginRequestDTO.setBusinessUnit(req.getBusinessUnit());
                    userService.logout(userLoginRequestDTO, request.getRemoteHost(), context.getRealPath(""), EnumTypes.APPLICATION_ID.SQM.toString(), false, request.getSession().getId());
                }
            } catch (Exception e) {
                logger.error(e.getMessage(), e);
                response = new BaseDTO();
                response.setMessage(e.getMessage());
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
        }else{
            throw new IllegalStateException("Unauthorized Access");
        }

        return response;
    }

    @RequestMapping(value = "ch/getLetterReport", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> getLetterReport(@RequestBody ChLetterReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChStandardLetterRpt504"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                ReportResponseDTO attachment = complaintHandlingReportService.getLetterReport(req);
                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_PDF);
                String filename = attachment.getFilename();
                ContentDisposition contentDisposition = ContentDisposition.builder("inline")
                        .filename(filename)
                        .build();
                headers.setContentDisposition(contentDisposition);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ch/getListingReport", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> getListingReport(@RequestBody ChListingReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChListingRpt504"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                ReportResponseDTO attachment = complaintHandlingReportService.getListingReport(req);
                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_PDF);
                String filename = attachment.getFilename();
                ContentDisposition contentDisposition = ContentDisposition.builder("inline")
                        .filename(filename)
                        .build();
                headers.setContentDisposition(contentDisposition);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }
//
    @RequestMapping(value = "ch/getParetoReport", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> getParetoReport(@RequestBody ChListingReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChParetoRpt504"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                ReportResponseDTO attachment = complaintHandlingReportService.getParetoReport(req);
                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_PDF);
                String filename = attachment.getFilename();
                ContentDisposition contentDisposition = ContentDisposition.builder("inline")
                        .filename(filename)
                        .build();
                headers.setContentDisposition(contentDisposition);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ch/getCaRelationReport", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> getCaRelationReport(@RequestBody ChToRelationReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChRelaChToCaRpt504"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                ReportResponseDTO attachment = complaintHandlingReportService.getCaRelationReport(req);
                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_PDF);
                String filename = attachment.getFilename();
                ContentDisposition contentDisposition = ContentDisposition.builder("inline")
                        .filename(filename)
                        .build();
                headers.setContentDisposition(contentDisposition);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ch/getNcRelationReport", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> getNcRelationReport(@RequestBody ChToRelationReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChRelaChToNcRpt504"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                ReportResponseDTO attachment = complaintHandlingReportService.getNcRelationReport(req);
                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_PDF);
                String filename = attachment.getFilename();
                ContentDisposition contentDisposition = ContentDisposition.builder("inline")
                        .filename(filename)
                        .build();
                headers.setContentDisposition(contentDisposition);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ch/getProcessReport", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> getProcessReport(@RequestBody ChProcessReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChProcess502"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                ReportResponseDTO attachment = complaintHandlingReportService.getProcessReport(req);
                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_PDF);
                String filename = attachment.getFilename();
                ContentDisposition contentDisposition = ContentDisposition.builder("inline")
                        .filename(filename)
                        .build();
                headers.setContentDisposition(contentDisposition);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ch/getTypeReportLists", method = RequestMethod.PUT)
    public ChTypeReportListsResponseDTO getTypeReportLists(@RequestBody BusinessUnitOnlyRequestDTO req) {
        ChTypeReportListsResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChProcess502"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = complaintHandlingReportService.getTypeReportLists(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ChTypeReportListsResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    /**
     * Validates if a part number exists in the Customer Master Part Number Relationship
     * for the specified customer. This is used when CH Type > "Use Customer Number to Part Number Relation" is enabled.
     *
     * @param request Contains partNumber, customerNumber, and businessUnit
     * @param httpServletRequest HTTP request for session access
     * @return Response containing isValid boolean and optional message
     */
    @RequestMapping(value = "/validateCustomerPartRelation", method = RequestMethod.PUT)
    public ResponseEntity<ValidateCustomerPartRelationResponseDTO> validateCustomerPartRelation(
            @RequestBody ValidateCustomerPartRelationRequestDTO request,
            HttpServletRequest httpServletRequest) {

        ValidateCustomerPartRelationResponseDTO response = new ValidateCustomerPartRelationResponseDTO();

        try {
            // Validate the customer-part number relationship
            boolean isValid = validationService.validateCustomerPartNumberRelation(
                request.getPartNumber(),
                request.getCustomerNumber(),
                request.getBusinessUnit()
            );

            response.setIsValid(isValid);

            if (!isValid) {
                response.setMessage("PART_NUMBER_NOT_IN_CUSTOMER_RELATION");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
            }

            return new ResponseEntity<>(response, HttpStatus.OK);

        } catch (Exception e) {
            logger.error("Error validating customer-part relation: " + e.getMessage(), e);
            response.setIsValid(false);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}
