// LINT_TAG 722998B82330DF3CB05D9C0F9BC6FE9A5CE463B3FF6EAF931876FF1F861E3923
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.aspect.LoggableList;
import com.tiptech.tipqadatamodel.aspect.LoggableProcessScreen;
import com.tiptech.tipqadatamodel.domain.AmType;
import com.tiptech.tipqadatamodel.dto.AmCommonCriteriaHistRequestDTO;
import com.tiptech.tipqadatamodel.dto.AmProcessReportDTO;
import com.tiptech.tipqadatamodel.dto.AmSpecificCriteriaHistRequestDTO;
import com.tiptech.tipqadatamodel.dto.AmToCaRelReportDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeFindFormRequestDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeFindFormResponseDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeToCaTypeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeToCaTypeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeToCommCritAuditListRequestDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeToCommCritAuditListResponseDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeToCommCritListRequestDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeToCommCritListResponseDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeUpdateSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.AmTypeUpdateSaveResponseDTO;
import com.tiptech.tipqadatamodel.dto.AuditCommonCriteriaUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditCommonCriteriaUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.AuditCompletionReportDTO;
import com.tiptech.tipqadatamodel.dto.AuditCriteriaDropDownInfoResponseDTO;
import com.tiptech.tipqadatamodel.dto.AuditScheduleCalendarReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditScheduleReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditSchedulingQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditSchedulingTypeRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditSpecificCriteriaUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditSpecificCriteriaUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.AuditTypeCommCritSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditTypeCommonCritRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditTypeCommonCritResponseDTO;
import com.tiptech.tipqadatamodel.dto.AuditTypeHistoryRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetAmProccessCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetAmProccessCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetAmSpecificCriteriaListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetAmSpecificCriteriaListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetAuditSpecificCriteriaListResponseDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.UpdateAmTypeToCaTypeRequestDTO;
import com.tiptech.tipqadatamodel.dto.UpdateAmTypeToCommCritRequestDTO;
import com.tiptech.tipqadatamodel.dto.ViewableAuditTypeListRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.AmApprovalRequestDTO;
import com.tiptech.tipqaservices.dto.AmApprovalResponseDTO;
import com.tiptech.tipqaservices.dto.AmAuditToCommSaveOrDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.AmAuditToPartGroupSaveOrDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.AmAuditToPartNumberSaveOrDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.AmAuditToProcessCodeSaveOrDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.AmCommToCritSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.AmDeleteScheduledAuditRequestDTO;
import com.tiptech.tipqaservices.dto.AmEscalationListRequestDTO;
import com.tiptech.tipqaservices.dto.AmEscalationListResponseDTO;
import com.tiptech.tipqaservices.dto.AmEscalationRequestDTO;
import com.tiptech.tipqaservices.dto.AmObjectiveCommentSaveRequestDTO;
import com.tiptech.tipqaservices.dto.AmObjectiveCommentSaveResponseDTO;
import com.tiptech.tipqaservices.dto.AmObjectiveCommentsRequestDTO;
import com.tiptech.tipqaservices.dto.AmObjectiveCommentsResponseDTO;
import com.tiptech.tipqaservices.dto.AmPartGroupToCritSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.AmPassFailCodeSaveRequestDTO;
import com.tiptech.tipqaservices.dto.AmPassFailCodeSaveResponseDTO;
import com.tiptech.tipqaservices.dto.AmPassFailCodesRequestDTO;
import com.tiptech.tipqaservices.dto.AmPassFailCodesResponseDTO;
import com.tiptech.tipqaservices.dto.AmProcessToCritSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.AmPwadminDTO;
import com.tiptech.tipqaservices.dto.AmReactivateScheduledAuditRequestDTO;
import com.tiptech.tipqaservices.dto.AmReverseAuditRequestDTO;
import com.tiptech.tipqaservices.dto.AmReverseAuditResponseDTO;
import com.tiptech.tipqaservices.dto.AmTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.AuditIdentificationRequestDTO;
import com.tiptech.tipqaservices.dto.AuditIdentificationResponseDTO;
import com.tiptech.tipqaservices.dto.AuditInitiateRequestDTO;
import com.tiptech.tipqaservices.dto.AuditListResponseDTO;
import com.tiptech.tipqaservices.dto.AuditResultAddRequestDTO;
import com.tiptech.tipqaservices.dto.AuditSaveResponseDTO;
import com.tiptech.tipqaservices.dto.AuditSchedulingQueryResponseDTO;
import com.tiptech.tipqaservices.dto.AuditTypesRequestDTO;
import com.tiptech.tipqaservices.dto.CreateOrUpdateAuditRequestDTO;
import com.tiptech.tipqaservices.dto.CriteriaDetailsResponseDTO;
import com.tiptech.tipqaservices.dto.DeleteBlankResultRequestDTO;
import com.tiptech.tipqaservices.dto.GetAmCommodityCodeToCommonCritListRequestDTO;
import com.tiptech.tipqaservices.dto.GetAmCommodityCodeToCommonCritListResponseDTO;
import com.tiptech.tipqaservices.dto.GetAmPartGroupToCommonCritListRequestDTO;
import com.tiptech.tipqaservices.dto.GetAmPartGroupToCommonCritListResponseDTO;
import com.tiptech.tipqaservices.dto.GetAmProcessCodesToCommonCritListRequestDTO;
import com.tiptech.tipqaservices.dto.GetAmProcessCodesToCommonCritListResponseDTO;
import com.tiptech.tipqaservices.dto.GetAuditCommonCriteriaListRequestDTO;
import com.tiptech.tipqaservices.dto.GetAuditCommonCriteriaListResponseDTO;
import com.tiptech.tipqaservices.dto.GetCommodityCodesRequestDTO;
import com.tiptech.tipqaservices.dto.GetCommodityCodesResponseDTO;
import com.tiptech.tipqaservices.dto.GetPartGroupForAMRequestDTO;
import com.tiptech.tipqaservices.dto.GetPartGroupResponseDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.ProcessCodeListDTO;
import com.tiptech.tipqaservices.dto.ReassignAuditRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignAuditResponseDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.SaveAuditRequestDTO;
import com.tiptech.tipqaservices.dto.SavedCriteriaListRequestDTO;
import com.tiptech.tipqaservices.dto.SavedCriteriaListResponseDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.dto.UpdateBlankResultRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateCriteriaRequestDTO;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.service.AuditProcessReportService;
import com.tiptech.tipqaservices.service.AuditReportService;
import com.tiptech.tipqaservices.service.AuditService;
import com.tiptech.tipqaservices.service.PartGroupService;
import com.tiptech.tipqaservices.service.ProcessCodeService;
import com.tiptech.tipqaservices.service.RecordLockingService;
import com.tiptech.tipqaservices.service.UserService;
import com.tiptech.tipqaweb.service.PushNotificationService;
import org.apache.commons.lang.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import javax.servlet.ServletContext;
import javax.servlet.http.HttpServletRequest;
import java.util.List;

import static org.springframework.http.MediaType.APPLICATION_FORM_URLENCODED_VALUE;

/**
 *
 * @author Dhaivat
 */

@RestController(value = "AuditController")
public class AuditController {
     
    final static Logger logger = LogManager.getLogger(AuditController.class);
    
    @Autowired
    private AuditService auditService;
    
    @Autowired
    private RecordLockingService recordLockingService;
    
    @Autowired
    private UserService userService;
        
    @Autowired
    private ProcessCodeService processCodeService;
    
    @Autowired
    private PartGroupService partGroupService;
    
    @Autowired
    private PushNotificationService pushNotificationService;

    @Autowired
    ServletContext context;
    
    @Autowired
    AuditProcessReportService auditProcessReportService;
    
    @Autowired
    AuditReportService auditReportService;
    
    public AuditController() {
    }
    
    @LoggableProcessScreen
    @RequestMapping(value = "/audit/getAuditIdentification", method = RequestMethod.PUT)
    public @ResponseBody AuditIdentificationResponseDTO getAuditIdentification(@RequestBody AuditIdentificationRequestDTO req){
        AuditIdentificationResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = auditService.getAuditIdentification(req, true);
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new AuditIdentificationResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }
    
    @LoggableList
    @RequestMapping(value = "/audit/queryAuditList", method = RequestMethod.PUT)
    public @ResponseBody AuditListResponseDTO queryAuditList(@RequestBody QueryRequestDTO req) {
        AuditListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = auditService.queryAuditList(req);
            }
        } catch (Throwable e) {
            response = new AuditListResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            String message = StringUtils.isNotBlank(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    // TODO Remove
    /*@RequestMapping(value = "/audit/getAuditList", method = RequestMethod.PUT)
    public @ResponseBody AuditListResponseDTO getAuditList(){
        AuditListResponseDTO response = null;
        try {
            
                response = auditService.getAuditList();
            
        } catch (Exception e) {
            response = new AuditListResponseDTO();
            System.out.println("AuditController.getAuditList()");
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }*/
    
    @LoggableProcessScreen
    @RequestMapping(value = "/audit/getAuditResult", method = RequestMethod.PUT)
    public @ResponseBody SavedCriteriaListResponseDTO getAuditResult(@RequestBody SavedCriteriaListRequestDTO req){
        SavedCriteriaListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = auditService.getCriteria(req);
            }
        } catch (Exception e) {
            response = new SavedCriteriaListResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/audit/addAuditResult", method = RequestMethod.PUT)
    public @ResponseBody CriteriaDetailsResponseDTO addAuditResult(@RequestBody AuditResultAddRequestDTO req){
        CriteriaDetailsResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = auditService.addAuditResult(req);
            }
        } catch (Exception e) {
            response = new CriteriaDetailsResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "audit/updateBlankResult", method = RequestMethod.PUT)
    public @ResponseBody AuditSaveResponseDTO updateBlankResult(@RequestBody UpdateBlankResultRequestDTO req){
        AuditSaveResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = auditService.updateBlankResult(req);
            }
        } catch (Exception e) {
            response = new AuditSaveResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "audit/deleteBlankResult", method = RequestMethod.PUT)
    public @ResponseBody SuccessDTO deleteBlankResult(@RequestBody DeleteBlankResultRequestDTO req){
        SuccessDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = auditService.deleteBlankResult(req);
            }
        } catch (Exception e) {
            response = new SuccessDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/audit/updateCriteria", method = RequestMethod.PUT)
    public @ResponseBody AuditSaveResponseDTO updateCriteria(@RequestBody UpdateCriteriaRequestDTO req, HttpServletRequest request){
        AuditSaveResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                if (req.getAmsn() == 0) {
                    response = new AuditSaveResponseDTO();
                    response.setIsSuccess(Boolean.TRUE);
                } else {

                    response = auditService.updateCriteria(req, request.getRemoteHost());
                }
            }
        } catch (Exception e) {
            response = new AuditSaveResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/audit/save", method = RequestMethod.PUT)
    public @ResponseBody AuditSaveResponseDTO saveAuditRecord(@RequestBody SaveAuditRequestDTO req, HttpServletRequest request){
        AuditSaveResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = auditService.saveAudit(req, request.getRemoteHost());
            }
        } catch (Exception e) {
            response = new AuditSaveResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/audit/memotext", method = RequestMethod.PUT)
    public @ResponseBody MemoResponseDTO getAuditMemoText(@RequestBody MemoRequestDTO req){
        MemoResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = auditService.getMemoText(req, false);
            }
        } catch (Exception e) {
            response = new MemoResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/audit/reassign", method = RequestMethod.PUT)
    public @ResponseBody ReassignAuditResponseDTO reassignAudit(@RequestBody ReassignAuditRequestDTO req, HttpServletRequest httpReq){
        ReassignAuditResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = auditService.reassignAudit(req, httpReq.getRemoteHost());
            }
        } catch (Exception e) {
            response = new ReassignAuditResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            //response.setMessage("Service failed due to unexpected exception.");
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/audit/getViewableAuditTypeList", method = RequestMethod.PUT)
    public @ResponseBody AmTypeListResponseDTO getViewableAuditTypeList(@RequestBody ViewableAuditTypeListRequestDTO req){
        AmTypeListResponseDTO response = null;
        try {
            
            response = auditService.getAvailableAmTypeForView(req);
            
        } catch (Exception e) {
            response = new AmTypeListResponseDTO();
            System.out.println("getViewableAuditTypeList");
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/audit/getAvailableAuditTypes", method = RequestMethod.PUT)
    public @ResponseBody AmTypeListResponseDTO getAvailableAuditTypes(@RequestBody AuditTypesRequestDTO req){
        AmTypeListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = auditService.getAvailableAmTypeForEdit(req.getBusinessUnit());
            }
        } catch (Exception e) {
            response = new AmTypeListResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/audit/getAuditTypeHistory", method = RequestMethod.PUT)
    public @ResponseBody AmTypeListResponseDTO getAuditTypeHistory(@RequestBody AuditTypeHistoryRequestDTO req){
        AmTypeListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = auditService.getAuditTypeHistory(req);
            }
        } catch (Exception e) {
            response = new AmTypeListResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/audit/lock", method = RequestMethod.PUT)
    public @ResponseBody RecordLockingResponseDTO lockAudit(@RequestBody AuditIdentificationRequestDTO aRequest) {
        RecordLockingResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                return recordLockingService.lockRecord(aRequest.getAmSn(), "AM", aRequest.getLoginId(), aRequest.getBusinessUnit(), false);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            //RecordLockingResponseDTO 
            response = new RecordLockingResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }    
        return response;
    }
    
    @RequestMapping(value = "/audit/unlock", method = RequestMethod.PUT)
    public @ResponseBody RecordLockingResponseDTO unlockAudit(@RequestBody AuditIdentificationRequestDTO aRequest) {
        RecordLockingResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                return recordLockingService.unLockRecord(aRequest.getAmSn(), "AM", aRequest.getLoginId(), aRequest.getBusinessUnit());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            //RecordLockingResponseDTO response = new RecordLockingResponseDTO();
            response = new RecordLockingResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n" + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/audit/cleanup", method = RequestMethod.PUT)
    public @ResponseBody AuditSaveResponseDTO auditCleanup(@RequestBody SaveAuditRequestDTO aRequest, HttpServletRequest request) {
        AuditSaveResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
                userLoginRequestDTO.setLoginId(aRequest.getLoginId());
                userLoginRequestDTO.setBusinessUnit(aRequest.getBusinessUnit());
                userService.logout(userLoginRequestDTO, request.getRemoteHost(), context.getRealPath(""), EnumTypes.APPLICATION_ID.SQM.toString(), false, request.getSession().getId());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AuditSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }        
        try {
            if (aRequest != null && aRequest.validate()) {
                response = auditService.saveAudit(aRequest, request.getRemoteHost());
            }
        } catch (Exception e) {
            response = new AuditSaveResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            return response;
        }
        try {
            if (aRequest != null && aRequest.validate()) {
                recordLockingService.unLockRecord(aRequest.getAmSn(), "AM", aRequest.getLoginId(), aRequest.getBusinessUnit());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AuditSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        } 
        
        return response;   
    }
    
    @RequestMapping(value = "/audit/unlockLogout", method = RequestMethod.PUT)
    public @ResponseBody AuditSaveResponseDTO auditUnlockLogout(@RequestBody SaveAuditRequestDTO aRequest, HttpServletRequest request) {
        AuditSaveResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
                userLoginRequestDTO.setLoginId(aRequest.getLoginId());
                userLoginRequestDTO.setBusinessUnit(aRequest.getBusinessUnit());
                userService.logout(userLoginRequestDTO, request.getRemoteHost(), context.getRealPath(""), EnumTypes.APPLICATION_ID.SQM.toString(), false, request.getSession().getId());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AuditSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        try {
            if (aRequest != null && aRequest.validate()) {
                recordLockingService.unLockRecord(aRequest.getAmSn(), "AM", aRequest.getLoginId(), aRequest.getBusinessUnit());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AuditSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;   
    }
    
    @RequestMapping(value = "/audit/getCommodityList", method = RequestMethod.PUT)
    public @ResponseBody GetCommodityCodesResponseDTO getCommodityCodeList(@RequestBody GetCommodityCodesRequestDTO aRequest) {
        GetCommodityCodesResponseDTO response = null;
        try {
            if (aRequest != null) {
                response = auditService.getCommodityCodeList(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetCommodityCodesResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/getAmCommtoCommonCritRelList", method = RequestMethod.PUT)
    public @ResponseBody GetAmCommodityCodeToCommonCritListResponseDTO getCommodityToCommonCritRelationList(@RequestBody GetAmCommodityCodeToCommonCritListRequestDTO request) {
        GetAmCommodityCodeToCommonCritListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.getActivatedAndOrDeactivatedCommodityToCommonCritRelList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetAmCommodityCodeToCommonCritListResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/getAMCommonCriteria", method = RequestMethod.PUT)
    public @ResponseBody GetAuditCommonCriteriaListResponseDTO getAMCommonCriteria() {
        GetAuditCommonCriteriaListResponseDTO response = null;
        try {
            response = auditService.getAMCommonCriteria();
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetAuditCommonCriteriaListResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/getAmCommonCriteriaList", method = RequestMethod.PUT)
    public @ResponseBody GetAuditCommonCriteriaListResponseDTO getAmCommonCritRelationList(@RequestBody GetAuditCommonCriteriaListRequestDTO request) {
        GetAuditCommonCriteriaListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.getAmCommonCriteriaList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetAuditCommonCriteriaListResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/getAmSpecificCriteriaList", method = RequestMethod.PUT)
    public @ResponseBody GetAmSpecificCriteriaListResponseDTO getAmSpecificCriteriaList(@RequestBody GetAmSpecificCriteriaListRequestDTO request) {
        GetAmSpecificCriteriaListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.getAmSpecificCriteriaList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetAmSpecificCriteriaListResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/updateAmCommonCriteria", method = RequestMethod.PUT)
    public @ResponseBody AuditCommonCriteriaUpdateResponseDTO updateAmCommonCriteria(@RequestBody AuditCommonCriteriaUpdateRequestDTO request) {
        AuditCommonCriteriaUpdateResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.updateAmCommonCriteria(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AuditCommonCriteriaUpdateResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/updateAmSpecificCriteria", method = RequestMethod.PUT)
    public @ResponseBody AuditSpecificCriteriaUpdateResponseDTO updateAmSpecificCriteria(@RequestBody AuditSpecificCriteriaUpdateRequestDTO request) {
        AuditSpecificCriteriaUpdateResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.updateAmSpecificCriteria(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AuditSpecificCriteriaUpdateResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/getAmCommonCriteriaHist", method = RequestMethod.PUT)
    public @ResponseBody GetAuditCommonCriteriaListResponseDTO getAmCommonCriteriaHist(@RequestBody AmCommonCriteriaHistRequestDTO request) {
        GetAuditCommonCriteriaListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.getAmCommonCriteriaHist(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetAuditCommonCriteriaListResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/getAmSpecificCriteriaHist", method = RequestMethod.PUT)
    public @ResponseBody GetAuditSpecificCriteriaListResponseDTO getAmSpecificCriteriaHist(@RequestBody AmSpecificCriteriaHistRequestDTO request) {
        GetAuditSpecificCriteriaListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.getAmSpecificCriteriaHist(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetAuditSpecificCriteriaListResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/getAmCriteriaDropDownInfo", method = RequestMethod.PUT)
    public @ResponseBody AuditCriteriaDropDownInfoResponseDTO getAmCriteriaDropDownInfo() {
        AuditCriteriaDropDownInfoResponseDTO response = null;
        try {
            response = auditService.getAmCriteriaDropDownInfo();
            
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AuditCriteriaDropDownInfoResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/amCommToCommonCritSaveOrUpdate", method = RequestMethod.PUT)
    public @ResponseBody AmCommToCritSaveOrUpdateRequestDTO amCommodityToCommonCritSaveOrUpdate(@RequestBody AmCommToCritSaveOrUpdateRequestDTO request) {
        AmCommToCritSaveOrUpdateRequestDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.amCommodityToCommonCritSaveOrUpdate(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AmCommToCritSaveOrUpdateRequestDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/getProcessCodeListForProcessCodesToCommonCritRel", method = RequestMethod.PUT)
    public @ResponseBody GetAmProccessCodeListResponseDTO getAmProccessCodeListList(@RequestBody GetAmProccessCodeListRequestDTO request) {
        GetAmProccessCodeListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.getAmProccessCodeListList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetAmProccessCodeListResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            
        }   
        return response;
    }
   
    @RequestMapping(value = "/audit/getAmProcessToCommonCritRelList", method = RequestMethod.PUT)
    public @ResponseBody GetAmProcessCodesToCommonCritListResponseDTO getProcessToCommonCritRelationList(@RequestBody GetAmProcessCodesToCommonCritListRequestDTO request) {
        GetAmProcessCodesToCommonCritListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.getActivatedAndOrDeactivatedProcessToCommonCritRelList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetAmProcessCodesToCommonCritListResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/amProcessToCommonCritSaveOrUpdate", method = RequestMethod.PUT)
    public @ResponseBody AmProcessToCritSaveOrUpdateRequestDTO amProcessToCommonCritSaveOrUpdate(@RequestBody AmProcessToCritSaveOrUpdateRequestDTO request) {
        AmProcessToCritSaveOrUpdateRequestDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.amProcessToCommonCritSaveOrUpdate(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AmProcessToCritSaveOrUpdateRequestDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/getAuditTypeToCommonCriteriaRelList", method = RequestMethod.PUT)
    public @ResponseBody AuditTypeCommonCritResponseDTO getAuditTypeCommonCriteria(@RequestBody AuditTypeCommonCritRequestDTO request) {
        AuditTypeCommonCritResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.getActivatedAndOrDeactivatedAuditTypeToCommonCritRelList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AuditTypeCommonCritResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/amAuditTypeToCommonCritSaveOrUpdate", method = RequestMethod.PUT)
    public @ResponseBody AuditTypeCommonCritResponseDTO saveAuditTypeCommonCriteria(@RequestBody AuditTypeCommCritSaveRequestDTO request) {
        AuditTypeCommonCritResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.amAuditTypeToCommonCritSaveOrUpdate(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AuditTypeCommonCritResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/getPartGroupListForPartGroupToCommonCritRel", method = RequestMethod.PUT)
    public @ResponseBody GetPartGroupResponseDTO getPartGroupListForPartGroupToCommonCritRelation(@RequestBody GetPartGroupForAMRequestDTO aRequest) {
        GetPartGroupResponseDTO response = null;
        try {
            if (aRequest != null) {
                response = auditService.getPartGroupForPartGroupToCommonInAudit(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetPartGroupResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/getAmPartGroupToCommonCritRelList", method = RequestMethod.PUT)
    public @ResponseBody GetAmPartGroupToCommonCritListResponseDTO getPartGroupToCommonCritRelationList(@RequestBody GetAmPartGroupToCommonCritListRequestDTO request) {
        GetAmPartGroupToCommonCritListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.getActivatedAndOrDeactivatedPartGroupToCommonCritRelList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetAmPartGroupToCommonCritListResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            
        }   
        return response;
    }
    
    
    @RequestMapping(value = "/audit/amPartGroupToCommonCritSaveOrUpdate", method = RequestMethod.PUT)
    public @ResponseBody AmPartGroupToCritSaveOrUpdateRequestDTO amPartGroupToCommonCritSaveOrUpdate(@RequestBody AmPartGroupToCritSaveOrUpdateRequestDTO request) {
        AmPartGroupToCritSaveOrUpdateRequestDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.amPartGroupToCommonCritSaveOrUpdate(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AmPartGroupToCritSaveOrUpdateRequestDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/amSchedulingGetList", method = RequestMethod.PUT)
    public @ResponseBody AuditSchedulingQueryResponseDTO amSchedulingGetList(@RequestBody AuditSchedulingQueryRequestDTO request) {
        AuditSchedulingQueryResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.getAuditSchedulingList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AuditSchedulingQueryResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/amSchedulingTypeSelect", method = RequestMethod.PUT)
    public @ResponseBody List<AmType> amSchedulingTypeSelect(@RequestBody AuditSchedulingTypeRequestDTO request) {
        List<AmType> response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.getAuditSchedulingTypeSelect(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = null;
//            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/amProcessCodeList", method = RequestMethod.PUT)
    public @ResponseBody ProcessCodeListDTO getProcessCodeList() {
        ProcessCodeListDTO response = null;
        try {
            response = processCodeService.getProcessCodeList();
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ProcessCodeListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/amPartGroupList", method = RequestMethod.PUT)
    public @ResponseBody GetPartGroupResponseDTO getPartGroupList() {
        GetPartGroupResponseDTO response = null;
        try {
            response = partGroupService.getPartGroupList();
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetPartGroupResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }   
        return response;
    }
    
    @RequestMapping(value = "audit/amPassFailCodes", method = RequestMethod.PUT)
    public @ResponseBody AmPassFailCodesResponseDTO getAmPassFailCodes(@RequestBody AmPassFailCodesRequestDTO req) {
        AmPassFailCodesResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = auditService.getAmPassFailCodes(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new AmPassFailCodesResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }   
        return response;
    }
    
    @RequestMapping(value = "audit/saveAmPassFailCode", method = RequestMethod.PUT)
    public @ResponseBody AmPassFailCodeSaveResponseDTO saveAmPassFailCode(@RequestBody AmPassFailCodeSaveRequestDTO req) {
        AmPassFailCodeSaveResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = auditService.saveAmPassFailCode(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new AmPassFailCodeSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }   
        return response;
    }
        
    @RequestMapping(value = "audit/amObjectiveComments", method = RequestMethod.PUT)
    public @ResponseBody AmObjectiveCommentsResponseDTO getObjectiveComments(@RequestBody AmObjectiveCommentsRequestDTO req) {
        AmObjectiveCommentsResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = auditService.getObjectiveComments(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new AmObjectiveCommentsResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }   
        return response;
    }
            
    @RequestMapping(value = "audit/saveAmObjectiveComment", method = RequestMethod.PUT)
    public @ResponseBody AmObjectiveCommentSaveResponseDTO saveAmObjectiveComment(@RequestBody AmObjectiveCommentSaveRequestDTO req) {
        AmObjectiveCommentSaveResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = auditService.saveAmObjectiveComment(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new AmObjectiveCommentSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/saveAmAuditToCommodity", method = RequestMethod.PUT)
    public @ResponseBody AmAuditToCommSaveOrDeleteRequestDTO saveAmAuditToCommodity(@RequestBody AmAuditToCommSaveOrDeleteRequestDTO request) {
        AmAuditToCommSaveOrDeleteRequestDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.saveAmAuditToComm(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AmAuditToCommSaveOrDeleteRequestDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/deleteAmAuditToCommodity", method = RequestMethod.PUT)
    public @ResponseBody AmAuditToCommSaveOrDeleteRequestDTO deleteAmAuditToCommodity(@RequestBody AmAuditToCommSaveOrDeleteRequestDTO request) {
        AmAuditToCommSaveOrDeleteRequestDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.deleteAmAuditToComm(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AmAuditToCommSaveOrDeleteRequestDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/saveAmAuditToPartNumber", method = RequestMethod.PUT)
    public @ResponseBody AmAuditToPartNumberSaveOrDeleteRequestDTO saveAmAuditToPartNumber(@RequestBody AmAuditToPartNumberSaveOrDeleteRequestDTO request) {
        AmAuditToPartNumberSaveOrDeleteRequestDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.saveAmAuditToPartNumber(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AmAuditToPartNumberSaveOrDeleteRequestDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/deleteAmAuditToPartNumber", method = RequestMethod.PUT)
    public @ResponseBody AmAuditToPartNumberSaveOrDeleteRequestDTO deleteAmAuditToPartNumber(@RequestBody AmAuditToPartNumberSaveOrDeleteRequestDTO request) {
        AmAuditToPartNumberSaveOrDeleteRequestDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.deleteAmAuditToPartNumber(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AmAuditToPartNumberSaveOrDeleteRequestDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/saveAmAuditToPartGroup", method = RequestMethod.PUT)
    public @ResponseBody AmAuditToPartGroupSaveOrDeleteRequestDTO saveAmAuditToPartGroup(@RequestBody AmAuditToPartGroupSaveOrDeleteRequestDTO request) {
        AmAuditToPartGroupSaveOrDeleteRequestDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.saveAmAuditToPartGroup(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AmAuditToPartGroupSaveOrDeleteRequestDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/deleteAmAuditToPartGroup", method = RequestMethod.PUT)
    public @ResponseBody AmAuditToPartGroupSaveOrDeleteRequestDTO deleteAmAuditToPartGroup(@RequestBody AmAuditToPartGroupSaveOrDeleteRequestDTO request) {
        AmAuditToPartGroupSaveOrDeleteRequestDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.deleteAmAuditToPartGroup(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AmAuditToPartGroupSaveOrDeleteRequestDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/saveAmAuditToProcessCode", method = RequestMethod.PUT)
    public @ResponseBody AmAuditToProcessCodeSaveOrDeleteRequestDTO saveAmAuditToProcessCode(@RequestBody AmAuditToProcessCodeSaveOrDeleteRequestDTO request) {
        AmAuditToProcessCodeSaveOrDeleteRequestDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.saveAmAuditToProcessCode(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AmAuditToProcessCodeSaveOrDeleteRequestDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/deleteAmAuditToProcessCode", method = RequestMethod.PUT)
    public @ResponseBody AmAuditToProcessCodeSaveOrDeleteRequestDTO deleteAmAuditToProcessCode(@RequestBody AmAuditToProcessCodeSaveOrDeleteRequestDTO request) {
        AmAuditToProcessCodeSaveOrDeleteRequestDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.deleteAmAuditToProcessCode(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AmAuditToProcessCodeSaveOrDeleteRequestDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/createOrUpdateAuditRecord", method = RequestMethod.PUT)
    public @ResponseBody CreateOrUpdateAuditRequestDTO createOrUpdateAudit(@RequestBody CreateOrUpdateAuditRequestDTO request) {
        CreateOrUpdateAuditRequestDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.createOrUpdateAudit(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CreateOrUpdateAuditRequestDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }   
        return response;
    }

    @RequestMapping(value = "/audit/deleteScheduledAudit", method = RequestMethod.PUT)
    public @ResponseBody AuditListResponseDTO deleteScheduledAudit(@RequestBody AmDeleteScheduledAuditRequestDTO request) {
        AuditListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                recordLockingService.unLockRecord(request.getAmsn(), "AM", request.getLoginID(), request.getBusinessUnit());
                response = auditService.deleteScheduledAudit(request);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new AuditListResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/reactivateScheduledAudit", method = RequestMethod.PUT)
    public @ResponseBody AuditListResponseDTO reactivateScheduledAudit(@RequestBody AmReactivateScheduledAuditRequestDTO request) {
        AuditListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.reactivateScheduledAudit(request);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new AuditListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }   
        return response;
    }

    @RequestMapping(value = "/audit/getAmPwadmin", method = RequestMethod.PUT)
    public @ResponseBody AmPwadminDTO getAmPwadmin() {
        AmPwadminDTO response = null;
        try {
            response = auditService.getAmPwadmin();
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AmPwadminDTO();
            response.setMessage(e.getMessage());
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/auditInitiate", method = RequestMethod.PUT)
    public @ResponseBody CreateOrUpdateAuditRequestDTO auditInitiate(@RequestBody AuditInitiateRequestDTO request) {
        CreateOrUpdateAuditRequestDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.auditInitiate(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CreateOrUpdateAuditRequestDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }   
        return response;
    }
    
    
    @RequestMapping(value = "/audit/reverseAudit", method = RequestMethod.PUT)
    public @ResponseBody AmReverseAuditResponseDTO reverseAudit(@RequestBody AmReverseAuditRequestDTO req) {
        AmReverseAuditResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                RecordLockingResponseDTO lockRes = recordLockingService.lockRecord(req.getAmsn(), "AM", req.getLoginId(), req.getBusinessUnit(), false);
                if (lockRes.isSuccess() ) {
                    pushNotificationService.publish("AM" + req.getAmsn()+req.getBusinessUnit(), lockRes.getLockStatus());
                } else {
                    response = new AmReverseAuditResponseDTO();
                    response.setMessage("UNABLE_TO_GET_LOCK");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return response;
                }

                response = auditService.reverseAudit(req);

                recordLockingService.unLockRecord(req.getAmsn(), "AM", req.getLoginId(), req.getBusinessUnit());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AmReverseAuditResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }   
        return response;
    }
    
    @RequestMapping(value = "/am/getReport", consumes=APPLICATION_FORM_URLENCODED_VALUE, method=RequestMethod.POST)
    public ResponseEntity<byte[]> downloadReport(@ModelAttribute AmProcessReportDTO req) {
        ResponseEntity<byte[]> response = null;
        try {
            if (req != null && req.validate()) {
                ReportResponseDTO attachment = auditProcessReportService.generateAuditProcessReport(req);

                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                String filename = attachment.getFilename();
                headers.setContentDispositionFormData("attachment", filename);
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                //ResponseEntity<byte[]> response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
                return response;
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            //ResponseEntity<byte[]> response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            //response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/audit/AmTypeToCommCritAuditList", method = RequestMethod.PUT)
    public @ResponseBody AmTypeToCommCritAuditListResponseDTO AmTypeToCommCritAuditList(@RequestBody AmTypeToCommCritAuditListRequestDTO request) {
        AmTypeToCommCritAuditListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.AmTypeToCommCritAuditList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AmTypeToCommCritAuditListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/getAmTypeToCommCritList", method = RequestMethod.PUT)
    public @ResponseBody AmTypeToCommCritListResponseDTO getAmTypeToCommCritList(@RequestBody AmTypeToCommCritListRequestDTO request) {
        AmTypeToCommCritListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.getAmTypeToCommCritList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AmTypeToCommCritListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/updateAmTypeToCommCrit", method = RequestMethod.PUT)
    public @ResponseBody AmTypeToCommCritListResponseDTO updateAmTypeToCommCrit(@RequestBody UpdateAmTypeToCommCritRequestDTO request) {
        AmTypeToCommCritListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.updateAmTypeToCommCrit(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AmTypeToCommCritListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/updateAmTypeToCaType", method = RequestMethod.PUT)
    public @ResponseBody AmTypeToCaTypeListResponseDTO updateAmTypeToCaType(@RequestBody UpdateAmTypeToCaTypeRequestDTO request) {
        AmTypeToCaTypeListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.updateAmTypeToCaType(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AmTypeToCaTypeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/getAmTypeToCaTypeList", method = RequestMethod.PUT)
    public @ResponseBody AmTypeToCaTypeListResponseDTO getAmTypeToCaTypeList(@RequestBody AmTypeToCaTypeListRequestDTO request) {
        AmTypeToCaTypeListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.getAmTypeToCaTypeList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AmTypeToCaTypeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }   
        return response;
    }
        
    @RequestMapping(value = "/audit/amToCaRelationReport", consumes = APPLICATION_FORM_URLENCODED_VALUE, method = RequestMethod.POST)
    public ResponseEntity<byte[]> amToCaRelationReport(@ModelAttribute AmToCaRelReportDTO req) {
        ResponseEntity<byte[]> response = null;
        try {
            if (req != null && req.validate()) {

                ReportResponseDTO attachment = auditReportService.generateAmToCaRelReport(req);

                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                String filename = attachment.getFilename();
                headers.setContentDispositionFormData("attachment", filename);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            //response.setMessage("Service failed due to unexpected exception.");

        }
        return response;
    }
      
    @RequestMapping(value = "/audit/auditCompletionReport", consumes = APPLICATION_FORM_URLENCODED_VALUE, method = RequestMethod.POST)
    public ResponseEntity<byte[]> auditCompletionReport(@ModelAttribute AuditCompletionReportDTO req) {
        ResponseEntity<byte[]> response = null;
        try {
            if (req != null && req.validate()) {

                ReportResponseDTO attachment = auditReportService.generateAuditCompletionReport(req);

                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                String filename = attachment.getFilename();
                headers.setContentDispositionFormData("attachment", filename);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            //response.setMessage("Service failed due to unexpected exception.");

        }
        return response;
    }
    
    @RequestMapping(value = "/audit/auditScheduleReport", consumes = APPLICATION_FORM_URLENCODED_VALUE, method = RequestMethod.POST)
    public ResponseEntity<byte[]> auditScheduleReport(@ModelAttribute AuditScheduleReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        try {
            if (req != null && req.validate()) {

                ReportResponseDTO attachment = auditReportService.generateAuditScheduleReport(req);

                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                String filename = attachment.getFilename();
                headers.setContentDispositionFormData("attachment", filename);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            //response.setMessage("Service failed due to unexpected exception.");

        }
        return response;
    }
    
    @RequestMapping(value = "/audit/auditScheduleCalendarReport", consumes = APPLICATION_FORM_URLENCODED_VALUE, method = RequestMethod.POST)
    public ResponseEntity<byte[]> auditScheduleCalendarReport(@ModelAttribute AuditScheduleCalendarReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        try {
            if (req != null && req.validate()) {

                ReportResponseDTO attachment = auditReportService.generateAuditScheduleCalendarReport(req);

                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                String filename = attachment.getFilename();
                headers.setContentDispositionFormData("attachment", filename);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            //response.setMessage("Service failed due to unexpected exception.");

        }
        return response;
    }
    
    @RequestMapping(value = "/audit/amTypeFindForm", method = RequestMethod.PUT)
    public @ResponseBody AmTypeFindFormResponseDTO amTypeFindForm(@RequestBody AmTypeFindFormRequestDTO request) {
        AmTypeFindFormResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.amTypeFindForm(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AmTypeFindFormResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }   
        return response;
    }
    
    @RequestMapping(value = "/audit/updateSaveAmTypeRecord", method = RequestMethod.PUT)
    public @ResponseBody AmTypeUpdateSaveResponseDTO updateSaveAmTypeRecord(@RequestBody AmTypeUpdateSaveRequestDTO request){
        AmTypeUpdateSaveResponseDTO response = null;
        try {
            response = auditService.updateSaveAmTypeRecord(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AmTypeUpdateSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "audit/getEscalationList", method = RequestMethod.PUT)
    public @ResponseBody AmEscalationListResponseDTO getEscalationList(@RequestBody AmEscalationListRequestDTO request) {
        AmEscalationListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.getEscalationList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AmEscalationListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }   
        return response;
    }
    
    @RequestMapping(value = "audit/updateEscalation", method = RequestMethod.PUT)
    public @ResponseBody SuccessDTO updateEscalation(@RequestBody AmEscalationRequestDTO request) {
        SuccessDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.updateEscalation(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SuccessDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }   
        return response;
    }
    
    @RequestMapping(value = "audit/setApproval", method = RequestMethod.PUT)
    public @ResponseBody AmApprovalResponseDTO setAuditApproval(@RequestBody AmApprovalRequestDTO request) {
        AmApprovalResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = auditService.setAuditApproval(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AmApprovalResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }   
        return response;
    }
}
