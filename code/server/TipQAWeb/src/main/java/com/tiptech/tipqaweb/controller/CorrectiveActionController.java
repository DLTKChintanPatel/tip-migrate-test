// LINT_TAG 97A826601D81BE7A187A8708E589F48335C7B7EFBD09F4BFDAE99BD1A54BE3F2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.aspect.LoggableList;
import com.tiptech.tipqadatamodel.aspect.LoggableProcessScreen;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CAApprovalCommentsRequestDTO;
import com.tiptech.tipqadatamodel.dto.CAApprovalCommentsResponseDTO;
import com.tiptech.tipqadatamodel.dto.CACategorySaveUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.CAHumanFactoryCategorySaveUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.CAResponsePendingRequestDTO;
import com.tiptech.tipqadatamodel.dto.CAToAMRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.CAToCHRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.CAToNCRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.Ca6MPopupDataDTO;
import com.tiptech.tipqadatamodel.dto.CaAgingReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaAssociatedPartsListRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaAssociatedPartsListResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaAssociatedPartsRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaAssociatedPartsResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaCategoryListRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaCategoryListResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaClsLetterRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaClsLetterResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaCreateOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaCreateOrUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaFactoryCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaFactoryCodeResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaHistoryReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaHumanFactoryCategoryListRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaHumanFactoryCategoryListResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaLateLetterRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaLinkedDocumentDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaLinkedDocumentInsertRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaLinkedDocumentInsertResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaLinkedDocumentListRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaLinkedDocumentListResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaLinkedDocumentUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaListEscalationRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaListingReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaParetoRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaProcessReportSetupRequest;
import com.tiptech.tipqadatamodel.dto.CaProcessReportSetupResponse;
import com.tiptech.tipqadatamodel.dto.CaReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaReportsActionPendingRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaSupplierRecoveryDataDTO;
import com.tiptech.tipqadatamodel.dto.CaTaskPlanCaCodeTemplateDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaTaskPlanCaCodeTemplateSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaTaskPlanTemplateNameDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaTaskPlanTemplateNameRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaTaskPlanTemplateNameResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaTemplateNameListResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaTypesRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaTypesResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaVoidDTO;
import com.tiptech.tipqadatamodel.dto.CorrectListResponseDTO;
import com.tiptech.tipqadatamodel.dto.CorrectiveActionVerifyRequestDTO;
import com.tiptech.tipqadatamodel.dto.CorrectiveActionVerifyResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartNumberResponseDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.ResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiskAssessmentLevelListRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiskAssessmentLevelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiskAssessmentLevelSaveUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveCaEscalationDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveCaTaskPlanTemplateUpperDTO;
import com.tiptech.tipqadatamodel.dto.caPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.caSupplierRecoverySaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.CASortApprovalRequestDTO;
import com.tiptech.tipqaservices.dto.CASortApprovalResponseDTO;
import com.tiptech.tipqaservices.dto.CaActionHistoryListResponseDTO;
import com.tiptech.tipqaservices.dto.CaActionHistoryRequestDTO;
import com.tiptech.tipqaservices.dto.CaApprovalsListRequestDTO;
import com.tiptech.tipqaservices.dto.CaApprovalsListResponseDTO;
import com.tiptech.tipqaservices.dto.CaCodeListRequestDTO;
import com.tiptech.tipqaservices.dto.CaCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.CaLetterListResponseDTO;
import com.tiptech.tipqaservices.dto.CaLetterRequestDTO;
import com.tiptech.tipqaservices.dto.CaLetterUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaLetterUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CaListResponseDTO;
import com.tiptech.tipqaservices.dto.CaProcessCodeListRequestDTO;
import com.tiptech.tipqaservices.dto.CaProcessReportListResponseDTO;
import com.tiptech.tipqaservices.dto.CaProcessReportRequestDTO;
import com.tiptech.tipqaservices.dto.CaProcessReportUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaProcessReportUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CaProcessRequestDTO;
import com.tiptech.tipqaservices.dto.CaProcessResponseDTO;
import com.tiptech.tipqaservices.dto.CaRequestDTO;
import com.tiptech.tipqaservices.dto.CaReverseRequestDTO;
import com.tiptech.tipqaservices.dto.CaTaskPlanListDTO;
import com.tiptech.tipqaservices.dto.CaTaskPlanRequestDTO;
import com.tiptech.tipqaservices.dto.CaTaskPlanTemplateDTO;
import com.tiptech.tipqaservices.dto.CaTaskPlanTemplateListRequestDTO;
import com.tiptech.tipqaservices.dto.CaTaskPlanTemplateRequestDTO;
import com.tiptech.tipqaservices.dto.CaTaskPlanTemplateResponseDTO;
import com.tiptech.tipqaservices.dto.CaTaskPlanUpdateDTO;
import com.tiptech.tipqaservices.dto.CaTemplateNameListRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypesForReportResponseDTO;
import com.tiptech.tipqaservices.dto.CaVoidDataRequestDTO;
import com.tiptech.tipqaservices.dto.CaVoidDataResponseDTO;
import com.tiptech.tipqaservices.dto.CalineCaCoListDTO;
import com.tiptech.tipqaservices.dto.CalineClsListDTO;
import com.tiptech.tipqaservices.dto.CalineDListDTO;
import com.tiptech.tipqaservices.dto.CorrectHistListRequestDTO;
import com.tiptech.tipqaservices.dto.CorrectHistListResponseDTO;
import com.tiptech.tipqaservices.dto.CorrectiveActionCleanupRequestDTO;
import com.tiptech.tipqaservices.dto.CorrectiveActionRequestDTO;
import com.tiptech.tipqaservices.dto.CorrectiveActionResponseDTO;
import com.tiptech.tipqaservices.dto.CreateLinkedCAFromAMRequestDTO;
import com.tiptech.tipqaservices.dto.PartNumberRequestDTO;
import com.tiptech.tipqaservices.dto.ProcessCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.ReassignCaRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignCaResponseDTO;
import com.tiptech.tipqaservices.dto.RecordLockingRequestDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.dto.ValidateApprovedGrpRequestDTO;
import com.tiptech.tipqaservices.dto.ValidateApprovedGrpResponseDTO;
import com.tiptech.tipqaservices.service.ApprovalGroupService;
import com.tiptech.tipqaservices.service.CorrectiveActionReportService;
import com.tiptech.tipqaservices.service.CorrectiveActionService;
import com.tiptech.tipqaservices.service.RecordLockingService;
import com.tiptech.tipqaservices.service.UserService;
// Issue 2407204: Optimistic Locking Import
import com.tiptech.tipqaservices.error.OptimisticLockException;
import org.hibernate.StaleObjectStateException;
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
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.ServletContext;
import jakarta.servlet.http.HttpServletRequest;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;
import static org.springframework.http.MediaType.APPLICATION_FORM_URLENCODED_VALUE;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;

/**
 *
 * @author Anand
 */
@RestController(value = "CorrectiveActionController")
public class CorrectiveActionController {

    final static Logger logger = LogManager.getLogger(CorrectiveActionController.class);

    @Autowired
    private CorrectiveActionService correctiveActionService;

    @Autowired
    private CorrectiveActionReportService correctiveActionReportService;

    @Autowired
    ServletContext context;

    @Autowired
    private UserService userService;

    @Autowired
    private RecordLockingService recordLockingService;

    @Autowired
    private ApprovalGroupService approvalGroupService;
    
    @Autowired
    private PushNotificationService pushNotificationService;

    @Autowired
    private HttpSession httpSession;


    @LoggableList
    @RequestMapping(value = "/ca/queryCAList", method = RequestMethod.PUT)
    public @ResponseBody
    CaListResponseDTO queryCAList(@RequestBody QueryRequestDTO req) {
        CaListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaProcess1"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.queryCAList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new CaListResponseDTO();
            //System.out.println(req.toString());
            String message = StringUtils.isNotBlank(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    // TODO Remove
    /*@RequestMapping(value = "/ca/list", method = RequestMethod.PUT)
    public @ResponseBody
    CaListResponseDTO getCAList(@RequestBody CaListRequestDTO req) {
        CaListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = correctiveActionService.getCAList(req);
            }
        } catch (Exception e) {
            response = new CaListResponseDTO();
            //System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }*/

    @RequestMapping(value = "ca/ApprovalsList", method = RequestMethod.PUT)
    public @ResponseBody
    CaApprovalsListResponseDTO getCAApprovalsList(@RequestBody CaApprovalsListRequestDTO req) {
        CaApprovalsListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsApprovals336"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.getCAApprovalsList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CaApprovalsListResponseDTO();
            //System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @LoggableProcessScreen
    @RequestMapping(value = "/ca/get", method = RequestMethod.PUT)
    public @ResponseBody
    CorrectiveActionResponseDTO getCA(@RequestBody CorrectiveActionRequestDTO req) {
        CorrectiveActionResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SPCfrmSpcPastResults302", "CAfrmCaProcess1", "CAtsClosure336"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.getCorrectiveAction(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CorrectiveActionResponseDTO();
            //System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/getCaCategoryList", method = RequestMethod.PUT)
    public @ResponseBody
    CaCategoryListResponseDTO getCaCategoryList(@RequestBody BaseRequestDTO req) {
        CaCategoryListResponseDTO response = null;
        //this end-point is being called from the find-form component tip-asset-category-find-form
        try {
            if (req != null && req.validate()) {
                response = correctiveActionService.getCaCategoryList(req);
            }
        } catch (Exception e) {
            response = new CaCategoryListResponseDTO();
            //System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/getCaTypes", method = RequestMethod.PUT)
    public @ResponseBody
    CaTypesResponseDTO getCaTypes(@RequestBody CaTypesRequestDTO req) {
        CaTypesResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaProcess1"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.getCaTypesToCreate(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CaTypesResponseDTO();
            //System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/getCATypesToGenerateCAFromSPC", method = RequestMethod.PUT)
    public @ResponseBody
    CaTypesResponseDTO getCATypesToGenerateCAFromAM(@RequestBody BaseRequestDTO req) {
        CaTypesResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SPCfrmSpcPastResults302", "CMfrmCmProcess1130", "CHfrmChProcess502","CHtsProduct503",
                                        "CHtsComplaint503", "CHtsEvaluation503", "CHtsCause503", "CHtsApprovals503", "CHtsClosure503",
                                         "FMEfrmFmeProcess", "NCfrmNcProcess65", "RSKfrmRskProcess1114"};

        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.getCATypesToGenerateCAFromSPC(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CaTypesResponseDTO();
            //System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ca/getCaTaskPlan", method = RequestMethod.PUT)
    public @ResponseBody
    CaTaskPlanListDTO getCaTaskPlan(@RequestBody CaTaskPlanRequestDTO req) {
        CaTaskPlanListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaEscalation160", "CAfrmCaProcess1"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.getCaTaskPlan(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CaTaskPlanListDTO();
            //System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ca/getCaTaskPlanTemplate", method = RequestMethod.PUT)
    public @ResponseBody
    CaTaskPlanTemplateDTO getCaTaskPlanTemplate(@RequestBody CaTaskPlanTemplateRequestDTO req) {
        //CaTaskPlanTemplateDTO response = new CaTaskPlanTemplateDTO();
        CaTaskPlanTemplateDTO response = null;
        //List<CaTaskPlanTemplateResponseDTO> taskPlans = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaProcess1"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    List<CaTaskPlanTemplateResponseDTO> taskPlans;
                    taskPlans = correctiveActionService.getTaskPlanTemplate(req);
                    response = new CaTaskPlanTemplateDTO();
                    response.setTaskPlanTemplates(taskPlans);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CaTaskPlanTemplateDTO();
            //System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/getCaTaskPlanTemplateList", method = RequestMethod.PUT)
    public @ResponseBody
    CaTaskPlanTemplateDTO getCaTaskPlanTemplateList(@RequestBody CaTaskPlanTemplateListRequestDTO req) {
        //CaTaskPlanTemplateDTO response = new CaTaskPlanTemplateDTO();
        CaTaskPlanTemplateDTO response = null;
        //List<CaTaskPlanTemplateResponseDTO> taskPlans = null;
        //This end-point is being called from find-form component tip-ca-task-plan-template-find-form
        try {
            if (req != null && req.validate()) {
                List<CaTaskPlanTemplateResponseDTO> taskPlans;
                taskPlans = correctiveActionService.getTaskPlanTemplateList(req);
                response = new CaTaskPlanTemplateDTO();
                response.setTaskPlanTemplates(taskPlans);
            }
        } catch (Exception e) {
            response = new CaTaskPlanTemplateDTO();
            //System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ca/validateAndGetPart", method = RequestMethod.PUT)
    public @ResponseBody
    PartNumberResponseDTO getCaPartNumber(@RequestBody PartNumberRequestDTO req) {
        PartNumberResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaProcess1", "NCfrmNcProcess65", "RIfrmRIInspect2"};
        //
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.getPartNumber(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new PartNumberResponseDTO();
            //System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ca/createOrUpdate", method = RequestMethod.PUT)
    public @ResponseBody
    ResponseEntity<CaCreateOrUpdateResponseDTO> createOrUpdate(@RequestBody CaCreateOrUpdateRequestDTO req) {
        CaCreateOrUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaProcess1", "CAtsClosure336", "CAtsFollowup336", "SPCfrmSpcPastResults302"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.createOrUpdate(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
            return ResponseEntity.ok(response);  // HTTP 200

        } catch (OptimisticLockException oe) {
            // Issue 2407204: HTTP 409 Conflict for concurrent modification
            logger.warn("Optimistic lock conflict for CA {}: {}",
                req != null && req.getCorrect() != null ? req.getCorrect().getCasn() : "unknown", oe.getMessage());

            response = new CaCreateOrUpdateResponseDTO();
            response.setSuccess(false);
            response.setMessage(oe.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setCurrentVersion(oe.getCurrentVersion());
            response.setExpectedVersion(oe.getExpectedVersion());
            response.setLastModifiedBy(oe.getLastModifiedBy());

            return ResponseEntity.status(HttpStatus.CONFLICT).body(response);  // HTTP 409

        } catch (StaleObjectStateException oe) {
            // Issue 2407204: Fallback for raw Hibernate stale object exception
            logger.warn("Stale object state conflict for CA: {}", oe.getMessage());
            response = new CaCreateOrUpdateResponseDTO();
            response.setSuccess(false);
            response.setMessage(oe.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return ResponseEntity.status(HttpStatus.CONFLICT).body(response);  // HTTP 409

        } catch (Exception e) {
            response = new CaCreateOrUpdateResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);  // HTTP 500
        }
    }

    @RequestMapping(value = "/ca/saveDiscrepancy", method = RequestMethod.PUT)
    public @ResponseBody
    CalineDListDTO saveDiscrepancy(@RequestBody CalineDListDTO req) {
        CalineDListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsDiscrepancy336", "CAfrmCaProcess1", "SPCfrmSpcPastResults302"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.saveDiscrepancy(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CalineDListDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ca/getCorrectHistList", method = RequestMethod.PUT)
    public @ResponseBody
    CorrectHistListResponseDTO getCorrectHistList(@RequestBody CorrectHistListRequestDTO req) {
        CorrectHistListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsDiscrepancy336"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.getCorrectHistList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CorrectHistListResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ca/saveTaskPlans", method = RequestMethod.PUT)
    public @ResponseBody
    CaTaskPlanListDTO saveTaskPlans(@RequestBody CaTaskPlanUpdateDTO req) {
        CaTaskPlanListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsCauseCorrect336", "CAfrmCaProcess1"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.updateCaTaskPlan(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CaTaskPlanListDTO();
            //System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ca/saveCauseCorrectiveAction", method = RequestMethod.PUT)
    public @ResponseBody
    CalineCaCoListDTO saveCauseCorrectiveAction(@RequestBody CalineCaCoListDTO req) {
        CalineCaCoListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsCauseCorrect336"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.saveCauseCorrectiveAction(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CalineCaCoListDTO();
            //System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ca/saveClosure", method = RequestMethod.PUT)
    public @ResponseBody
    CalineClsListDTO saveClosure(@RequestBody CalineClsListDTO req) {
        CalineClsListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsClosure336"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.saveClosure(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CalineClsListDTO();
            //System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ca/processCa", method = RequestMethod.PUT)
    public @ResponseBody
    CaProcessResponseDTO processToNextCaState(@RequestBody CaProcessRequestDTO req) {
        CaProcessResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaProcess1", "CAtsFollowup336", "CAtsDiscrepancy336", "CAtsClosure336", "CAtsCauseCorrect336", "CAtsApprovals336"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    RecordLockingResponseDTO lockRes = recordLockingService.lockRecord(req.getCasn(), "CA", req.getLoginId(), req.getBusinessUnit(), false);
                    if (lockRes.isSuccess()) {
                        pushNotificationService.publish("CA" + req.getCasn() + req.getBusinessUnit(), lockRes.getLockStatus());
                    } else {
                        response = new CaProcessResponseDTO();
                        response.setMessage("UNABLE_TO_GET_LOCK");
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                        return response;
                    }

                    response = correctiveActionService.processToNextCaState(req);

                    lockRes = recordLockingService.unLockRecord(req.getCasn(), "CA", req.getLoginId(), req.getBusinessUnit());
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CaProcessResponseDTO();
            //System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ca/validateApprovedGrp", method = RequestMethod.PUT)
    public @ResponseBody
    ValidateApprovedGrpResponseDTO validateApprovedGrp(@RequestBody ValidateApprovedGrpRequestDTO req) {
        ValidateApprovedGrpResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"APQfrmApqProcess1075", "CMfrmCmProcess1130", "CHtsApprovals503", "CAtsApprovals336", "DMtsApprovals659", "FMEfrmFmeProcess", "SFEfrmManufacturingPlan822", "NCtsApprovals349", "NCfrmNcProcess65", "RSKfrmRskProcess1114"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = approvalGroupService.validateApprovedGrp(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new ValidateApprovedGrpResponseDTO();
            //System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ca/createOrUpdateApproval", method = RequestMethod.PUT)
    public @ResponseBody
    CaProcessResponseDTO createNewCAApproval(@RequestBody CaProcessRequestDTO req) {
        CaProcessResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsApprovals336"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.createNewCAApproval(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CaProcessResponseDTO();
            //System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ca/reassigCorrectiveAction", method = RequestMethod.PUT)
    public @ResponseBody
    ReassignCaResponseDTO reassignCaRecord(@RequestBody ReassignCaRequestDTO request) {
        ReassignCaResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaProcess1", "CAtsCauseCorrect336", "CAtsDiscrepancy336"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = correctiveActionService.reassignCaRecord(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ReassignCaResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ca/saveUpdateApprovalComments", method = RequestMethod.PUT)
    public @ResponseBody
    CAApprovalCommentsResponseDTO saveUpdateApprovalComments(@RequestBody CAApprovalCommentsRequestDTO req) {
        CAApprovalCommentsResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsApprovals336"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.saveUpdateApprovalComments(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CAApprovalCommentsResponseDTO();
            //System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ca/sortApprovals", method = RequestMethod.PUT)
    public @ResponseBody
    CASortApprovalResponseDTO sortApprovals(@RequestBody CASortApprovalRequestDTO req) {
        CASortApprovalResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsApprovals336"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.sortApprovals(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CASortApprovalResponseDTO();
            //System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ca/unlock", method = RequestMethod.PUT)
    public @ResponseBody
    RecordLockingResponseDTO unlockCorrectiveAction(@RequestBody RecordLockingRequestDTO aRequest) {
        RecordLockingResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaProcess1", "CAtsApprovals336", "CAtsCauseCorrect336", "CAtsClosure336", "CAtsDiscrepancy336", "CAtsFollowup336"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    return recordLockingService.unLockRecord(aRequest.getLockSN(), "CA", aRequest.getLoginId(), aRequest.getBusinessUnit());
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            //RecordLockingResponseDTO response = new RecordLockingResponseDTO();
            response = new RecordLockingResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            //return response;
        }
        return response;
    }

    @RequestMapping(value = "/ca/lock", method = RequestMethod.PUT)
    public @ResponseBody
    RecordLockingResponseDTO lockCorrectiveAction(@RequestBody RecordLockingRequestDTO aRequest) {
        RecordLockingResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaProcess1" , "CAtsApprovals336" , "CAtsCauseCorrect336", "CAtsClosure336", "CAtsDiscrepancy336", "CAtsFollowup336"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = recordLockingService.lockRecord(aRequest.getLockSN(), "CA", aRequest.getLoginId(), aRequest.getBusinessUnit(), false);
                    if (response.isSuccess()) {
                        pushNotificationService.publish("CA" + aRequest.getLockSN() + aRequest.getBusinessUnit(), response.getLockStatus());
                    }
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            //RecordLockingResponseDTO response = new RecordLockingResponseDTO();
            response = new RecordLockingResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            //return response;
        }
        return response;
    }

    @RequestMapping(value = "/ca/cleanup", method = RequestMethod.PUT)
    public @ResponseBody
    CaCreateOrUpdateResponseDTO correctiveActionCleanup(@RequestBody CorrectiveActionCleanupRequestDTO aRequest, HttpServletRequest request) {
        CaCreateOrUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaProcess1"};
        //Do logout
        if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
        try {
                if (aRequest != null && aRequest.validate()) {
                    UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
                    userLoginRequestDTO.setLoginId(aRequest.getLoginId());
                    userLoginRequestDTO.setBusinessUnit(aRequest.getBusinessUnit());
                    userService.logout(userLoginRequestDTO, request.getRemoteHost(), context.getRealPath(""), EnumTypes.APPLICATION_ID.SQM.toString(), false, request.getSession().getId());
                }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaCreateOrUpdateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        //Save corrective action
        try {
            if (aRequest != null && aRequest.validate()) {
                CaCreateOrUpdateRequestDTO caSaveRequest = new CaCreateOrUpdateRequestDTO();
                BeanUtils.copyProperties(aRequest, caSaveRequest);
                correctiveActionService.createOrUpdate(caSaveRequest);
            }
        } catch (Exception e) {
            response = new CaCreateOrUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }

        //Save discrepancy data
        try {
            if (aRequest != null && aRequest.validate() && aRequest.getCaLineDList() != null) {
                CalineDListDTO saveDiscripanyRequest = new CalineDListDTO();
                BeanUtils.copyProperties(aRequest, saveDiscripanyRequest);
                correctiveActionService.saveDiscrepancy(saveDiscripanyRequest);
            }
        } catch (Exception e) {
            response = new CaCreateOrUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }

        //Save cause/corrective action data
        try {
            if (aRequest != null && aRequest.validate() && aRequest.getCalineCaCoList() != null) {
                CalineCaCoListDTO saveCauseCaRequest = new CalineCaCoListDTO();
                BeanUtils.copyProperties(aRequest, saveCauseCaRequest);
                correctiveActionService.saveCauseCorrectiveAction(saveCauseCaRequest);
            }
        } catch (Exception e) {
            response = new CaCreateOrUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }

        //Save closure data
        try {
            if (aRequest != null && aRequest.validate() && aRequest.getCalineClsList() != null) {
                CalineClsListDTO saveCaClosureRequest = new CalineClsListDTO();
                BeanUtils.copyProperties(aRequest, saveCaClosureRequest);
                correctiveActionService.saveClosure(saveCaClosureRequest);
            }
        } catch (Exception e) {
            response = new CaCreateOrUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }

        //Unlock the CA record
        try {
            if (aRequest != null && aRequest.validate()) {
                recordLockingService.unLockRecord(aRequest.getCasn(), "CA", aRequest.getLoginId(), aRequest.getBusinessUnit());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaCreateOrUpdateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        }else{
            throw new IllegalStateException("Unauthorized Access");
        }

        return response;
    }

    @RequestMapping(value = "/ca/createLinkedCA", method = RequestMethod.PUT)
    public @ResponseBody
    CorrectiveActionResponseDTO createLinkedCa(@RequestBody CreateLinkedCAFromAMRequestDTO req) {
        CorrectiveActionResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"AMfrmAMAudit384"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.createLinkedCA(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CorrectiveActionResponseDTO();
            //System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ca/factoryCodeList", method = RequestMethod.PUT)
    public @ResponseBody
    CaFactoryCodeResponseDTO getFactoryCodeList(@RequestBody CaFactoryCodeRequestDTO req) {
        CaFactoryCodeResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaProcess1"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.getFactoryCodeList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CaFactoryCodeResponseDTO();
            //System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/ca/getReport", consumes = APPLICATION_FORM_URLENCODED_VALUE, method = RequestMethod.POST)
    public ResponseEntity<byte[]> downloadReport(@ModelAttribute CaReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaProcess1"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                ReportResponseDTO attachment = correctiveActionReportService.generateCorrectiveActionReport(req);

                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                String filename = attachment.getFilename();
                headers.setContentDispositionFormData("attachment", filename);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                //ResponseEntity<byte[]> response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);

                return response;
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
    }

    @RequestMapping(value = "/ca/pwAdmin", method = RequestMethod.PUT)
    public @ResponseBody
    caPwAdminResponseDTO getPwadmin(@RequestBody pwAdminRequestDTO request) {
        caPwAdminResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmGMotd326", "CHfrmChProcess502", "CAfrmCaProcess1", "NCfrmNcProcess65", "SPCfrmSpcPastResults302"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = correctiveActionService.getPwadmin(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new caPwAdminResponseDTO();
            //System.out.println(request.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ca/verify", method = RequestMethod.PUT)
    public @ResponseBody
    CorrectiveActionVerifyResponseDTO verifyCorrectiveAction(@RequestBody CorrectiveActionVerifyRequestDTO req) {
        CorrectiveActionVerifyResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHtsProduct503", "CHtsComplaint503", "CHtsEvaluation503", "NCtsCreatePreNew349", "NCtsCreatePreSupRvw349", "NCtsCreatePrePredis349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.verifyCorrectiveAction(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            response = new CorrectiveActionVerifyResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ca/insertLinkedDocument", method = RequestMethod.PUT)
    public @ResponseBody
    CaLinkedDocumentInsertResponseDTO insertCaLinkedDocument(@RequestBody CaLinkedDocumentInsertRequestDTO req) {
        CaLinkedDocumentInsertResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsCreatePreNew349", "NCtsCreatePreSupRvw349", "NCtsCreatePrePredis349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.insertCaLinkedDocument(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            response = new CaLinkedDocumentInsertResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ca/getCaActionHistoryList", method = RequestMethod.PUT)
    public @ResponseBody CaActionHistoryListResponseDTO getCaActionHistoryList(@RequestBody CaRequestDTO aRequest) {
        CaActionHistoryListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaProcess1"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = correctiveActionService.getCaActionHistoryList(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaActionHistoryListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ca/getCaProcessReportList", method = RequestMethod.PUT)
    public @ResponseBody CaProcessReportListResponseDTO getCaProcessReportList(@RequestBody CaProcessReportRequestDTO aRequest) {
        CaProcessReportListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaProcess1", "CAfrmCaProcessReport416"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = correctiveActionReportService.getCaProcessReportList(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaProcessReportListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ca/updateSaveCaProcessReportRecord", method = RequestMethod.PUT)
    public @ResponseBody CaProcessReportUpdateSaveResponseDTO updateSaveCaProcessReportRecord(@RequestBody CaProcessReportUpdateSaveRequestDTO aRequest) {
        CaProcessReportUpdateSaveResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaProcessReport416"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = correctiveActionReportService.updateSaveCaProcessReportRecord(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaProcessReportUpdateSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ca/deleteCaProcessReportRecord", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO deleteCaProcessReportRecord(@RequestBody CaProcessReportRequestDTO aRequest) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaProcessReport416"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = correctiveActionReportService.deleteCaProcessReportRecord(aRequest);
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
    
    @RequestMapping(value = "ca/getCaLetterList", method = RequestMethod.PUT)
    public @ResponseBody CaLetterListResponseDTO getCaLetterList(@RequestBody CaLetterRequestDTO aRequest) {
        CaLetterListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaLetter416"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = correctiveActionReportService.getCaLetterList(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaLetterListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ca/updateSaveCaLetterRecord", method = RequestMethod.PUT)
    public @ResponseBody CaLetterUpdateSaveResponseDTO updateSaveCaLetterRecord(@RequestBody CaLetterUpdateSaveRequestDTO aRequest) {
        CaLetterUpdateSaveResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaLetter416"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = correctiveActionReportService.updateSaveCaLetterRecord(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaLetterUpdateSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ca/deleteCaLetterRecord", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO deleteCaLetterRecord(@RequestBody CaLetterRequestDTO aRequest) {
        BaseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (aRequest != null && aRequest.validate()) {
                response = correctiveActionReportService.deleteCaLetterRecord(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ca/getCaProcessCodeList", method = RequestMethod.PUT)
    public @ResponseBody ProcessCodeListResponseDTO getCaProcessCodeList(@RequestBody CaProcessCodeListRequestDTO aRequest) {
        ProcessCodeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaType416"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = correctiveActionService.getCaProcessCodeList(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ProcessCodeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ca/getCaCodeList", method = RequestMethod.PUT)
    public @ResponseBody CaCodeListResponseDTO getCaCodeList(@RequestBody CaCodeListRequestDTO aRequest) {
        CaCodeListResponseDTO response = null;
        //This end-point is being called from a find-form component
        try {
            if (aRequest != null && aRequest.validate()) {
                response = correctiveActionService.getCaCodeList(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaCodeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/pareto", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadParetoReport(@RequestBody CaParetoRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaParetoRpt112"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {

                    ReportResponseDTO attachment = correctiveActionReportService.generateParetoReport(req);

                    byte[] contents = attachment.getAttachment();

                    HttpHeaders headers = new HttpHeaders();
                    headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                    String filename = attachment.getFilename();
                    headers.setContentDispositionFormData("attachment", filename);
                    headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                    headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                    response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
    
    @RequestMapping(value = "/ca/lateLetter", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadLateLetterReport(@RequestBody CaLateLetterRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaLateNoticeRpt112"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {

                    ReportResponseDTO attachment = correctiveActionReportService.generateLateLetterReport(req);

                    byte[] contents = attachment.getAttachment();
                    String message = attachment.getMessage();
                    HttpHeaders headers = new HttpHeaders();

                    if (!isNullorEmpty(message)) {
                        headers.add("Warning", message);
                        headers.add("Access-Control-Expose-Headers", "Warning");
                        headers.setContentDispositionFormData("", "");
                        response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
                    } else {
                        headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                        String filename = attachment.getFilename();
                        headers.setContentDispositionFormData("attachment", filename);
                        headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                        headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                        response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
                    }
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }

        } catch (Exception e) {
            e.printStackTrace();
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            //response.setMessage("Service failed due to unexpected exception.");

        }
        return response;
    }
    
    @RequestMapping(value = "/ca/agingReport", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadAgingReport(@RequestBody CaAgingReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaAgingRpt112"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {

                    ReportResponseDTO attachment = correctiveActionReportService.generateAgingReport(req);

                    byte[] contents = attachment.getAttachment();

                    HttpHeaders headers = new HttpHeaders();
                    headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                    String filename = attachment.getFilename();
                    headers.setContentDispositionFormData("attachment", filename);
                    headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                    headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                    response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }

        } catch (Exception e) {
            e.printStackTrace();
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            //response.setMessage("Service failed due to unexpected exception.");

        }
        return response;
    }
    
    @RequestMapping(value = "/ca/listingReport", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadListingReport(@RequestBody CaListingReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaListCaRpt112"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {

                    ReportResponseDTO attachment = correctiveActionReportService.generateListingReport(req);

                    byte[] contents = attachment.getAttachment();

                    HttpHeaders headers = new HttpHeaders();
                    headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                    String filename = attachment.getFilename();
                    headers.setContentDispositionFormData("attachment", filename);
                    headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                    headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                    response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }

        } catch (Exception e) {
            e.printStackTrace();
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            //response.setMessage("Service failed due to unexpected exception.");

        }
        return response;
    }

    @RequestMapping(value = "/ca/caToChRelation", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadCaToChRelationReport(@RequestBody CAToCHRelationRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaRelaCaToChRpt112"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                ReportResponseDTO attachment = correctiveActionReportService.generateCaToChRelationReport(req);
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
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }

        } catch (Exception e) {
            e.printStackTrace();
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/caGeneral/getCaListForEsca", method = RequestMethod.PUT)
    public @ResponseBody
    CorrectListResponseDTO getCaListForEsca(@RequestBody CaListEscalationRequestDTO req) {
        CorrectListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaEscalation160"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req.getBusinessUnit() != null) {
                    response = correctiveActionService.getCaListForEsca(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CorrectListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/caGeneral/saveCaEscalationData", method = RequestMethod.PUT)
    public @ResponseBody
    CorrectListResponseDTO saveCaEscalationData(@RequestBody SaveCaEscalationDataRequestDTO req) {
        CorrectListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaEscalation160"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (!isNull(req.getCorrect())) {
                    response = correctiveActionService.saveCaEscalationData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CorrectListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/getCaCategoryListByQuery", method = RequestMethod.PUT)
    public @ResponseBody
    CaCategoryListResponseDTO getCaCategoryList(@RequestBody CaCategoryListRequestDTO req) {
        CaCategoryListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = correctiveActionService.getCaCategories(req);
            }
        } catch (Exception e) {
            response = new CaCategoryListResponseDTO();
            //System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ca/updateCaCategory", method = RequestMethod.PUT)
    public ResultDTO updateDMCategory(@RequestBody CACategorySaveUpdateRequestDTO req) {
        ResultDTO response = new ResultDTO();
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                response = correctiveActionService.saveUpdateCaCategoryData(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ResultDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/getCaHumanFactoryCategoryListByQuery", method = RequestMethod.PUT)
    public @ResponseBody
    CaHumanFactoryCategoryListResponseDTO getCaHumanFactoryCategoryListByQuery(@RequestBody CaHumanFactoryCategoryListRequestDTO req) {
        CaHumanFactoryCategoryListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaHumanFactorCategory168"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.getCaHumanFactoryCategories(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CaHumanFactoryCategoryListResponseDTO();
            //System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ca/updateCaHumanFactoryCategory", method = RequestMethod.PUT)
    public ResultDTO updateCaHumanFactoryCategory(@RequestBody CAHumanFactoryCategorySaveUpdateRequestDTO req) {
        ResultDTO response = new ResultDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaHumanFactorCategory168"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.saveUpdateCaHumanFactoryCategoryData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ResultDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/getRiskAssessmentLevelListByQuery", method = RequestMethod.PUT)
    public @ResponseBody
    RiskAssessmentLevelListResponseDTO getRiskAssessmentLevelListByQuery(@RequestBody RiskAssessmentLevelListRequestDTO req) {
        RiskAssessmentLevelListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"APQfrmApqTracking1076", "CMfrmCmTracking1131", "MDfrmGRiskAssessmentLevel953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.getRiskAssessmentLevels(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new RiskAssessmentLevelListResponseDTO();
            //System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ca/updateRiskAssessmentLevel", method = RequestMethod.PUT)
    public RiskAssessmentLevelSaveUpdateRequestDTO updateRiskAssessmentLevel(@RequestBody RiskAssessmentLevelSaveUpdateRequestDTO req) {
        RiskAssessmentLevelSaveUpdateRequestDTO response = new RiskAssessmentLevelSaveUpdateRequestDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmGRiskAssessmentLevel953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.saveUpdateRiskAssessmentLevelData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new RiskAssessmentLevelSaveUpdateRequestDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/caGeneral/getTemplateNameList", method = RequestMethod.PUT)
    public @ResponseBody
    CaTemplateNameListResponseDTO getTemplateNameList(@RequestBody CaTemplateNameListRequestDTO req) {
        CaTemplateNameListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaTaskPlanTemplates160"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.getTemplateNameList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CaTemplateNameListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/caGeneral/getCaTaskPlanTemplateNameData", method = RequestMethod.PUT)
    public @ResponseBody
    CaTaskPlanTemplateNameResponseDTO getCaTaskPlanTemplateNameData(@RequestBody CaTaskPlanTemplateNameRequestDTO req) {
        CaTaskPlanTemplateNameResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaTaskPlanTemplates160"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.getCaTaskPlanTemplateNameData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CaTaskPlanTemplateNameResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/caGeneral/saveCaTaskPlanCaCodeTemplate", method = RequestMethod.PUT)
    public @ResponseBody
    CaTaskPlanTemplateNameResponseDTO saveCaTaskPlanCaCodeTemplate(@RequestBody CaTaskPlanCaCodeTemplateSaveRequestDTO req) {
        CaTaskPlanTemplateNameResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaTaskPlanTemplates160"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req.getTaskPlanTemplateLowerData() != null) {
                    response = correctiveActionService.saveCaTaskPlanCaCodeTemplate(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CaTaskPlanTemplateNameResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/caGeneral/deleteCaCodeTemplateData", method = RequestMethod.PUT)
    public @ResponseBody
    CaTaskPlanTemplateNameResponseDTO deleteCaCodeTemplateData(@RequestBody CaTaskPlanCaCodeTemplateDeleteRequestDTO req) {
        CaTaskPlanTemplateNameResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaTaskPlanTemplates160"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = correctiveActionService.deleteCaCodeTemplateData(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CaTaskPlanTemplateNameResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/caGeneral/saveTaskPlanUpperData", method = RequestMethod.PUT)
    public @ResponseBody
    CaTemplateNameListResponseDTO saveTaskPlanUpperData(@RequestBody SaveCaTaskPlanTemplateUpperDTO req) {
        CaTemplateNameListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaTaskPlanTemplates160"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req.getTemplateName() != null) {
                    response = correctiveActionService.saveTaskPlanUpperData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CaTemplateNameListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/caGeneral/deleteTaskPlanUpperData", method = RequestMethod.PUT)
    public @ResponseBody
    void deleteTaskPlanUpperData(@RequestBody CaTaskPlanTemplateNameDeleteRequestDTO req) {
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaTaskPlanTemplates160"};
        if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
            correctiveActionService.deleteTaskPlanUpperData(req);
        }else{
            throw new IllegalStateException("Unauthorized Access");
        }
    }
    
    @RequestMapping(value = "/ca/getCaVoidData", method = RequestMethod.PUT)
    public CaVoidDataResponseDTO getCaVoidData(@RequestBody CaVoidDataRequestDTO req) {
        CaVoidDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaVoid160"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = correctiveActionService.getCaVoidData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new CaVoidDataResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ca/voidCorrectiveAction", method = RequestMethod.PUT)
    public @ResponseBody ResultDTO voidCorrectiveAction(@RequestBody CaVoidDTO req) {
        ResultDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaVoid160"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.voidCorrectiveAction(req);
                } else {
                    response = new ResultDTO();
                    response.setSuccess(false);
                    response.setMessage("REQUEST_PARAMS_INVALID");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ResultDTO();
            response.setSuccess(false);
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;        
    }
    
    @RequestMapping(value = "/ca/reverse", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO reverseCa(@RequestBody CaReverseRequestDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaProcess1"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    RecordLockingResponseDTO lockRes = recordLockingService.lockRecord(req.getCasn(), "CA", req.getLoginId(), req.getBusinessUnit(), false);
                    if (lockRes.isSuccess()) {
                        pushNotificationService.publish("CA" + req.getCasn() + req.getBusinessUnit(), lockRes.getLockStatus());
                    } else {
                        response = new BaseDTO();
                        response.setMessage("UNABLE_TO_GET_LOCK");
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                        return response;
                    }

                    response = correctiveActionService.reverseCa(req);

                    lockRes = recordLockingService.unLockRecord(req.getCasn(), "CA", req.getLoginId(), req.getBusinessUnit());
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
    
    @RequestMapping(value = "/linkedDocument/getCaLinkedDocumentList", method = RequestMethod.PUT)
    public @ResponseBody
    CaLinkedDocumentListResponseDTO getCaLinkedDocumentList(@RequestBody CaLinkedDocumentListRequestDTO req) {
        CaLinkedDocumentListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaProcess1"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.getCaLinkedDocumentList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CaLinkedDocumentListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/linkedDocument/updateSaveCaLinkedDocument", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO updateSaveCaLinkedDocument(@RequestBody CaLinkedDocumentUpdateRequestDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHtsEvaluation503"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.updateSaveCaLinkedDocument(req);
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
    
    @RequestMapping(value = "/linkedDocument/validateCaLinkedDocument", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO validateCaLinkedDocument(@RequestBody CaLinkedDocumentUpdateRequestDTO req) {
        BaseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                response = correctiveActionService.validateCaLinkedDocument(req);
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/linkedDocument/deleteCaLinkedDocument", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO updateSaveCaLinkedDocument(@RequestBody CaLinkedDocumentDeleteRequestDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHtsEvaluation503"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.deleteCaLinkedDocument(req);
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
    
    @RequestMapping(value = "/getCaRecord", method = RequestMethod.PUT)
    public @ResponseBody
    Correct getCaRecord(@RequestBody CorrectiveActionRequestDTO req) {
        Correct response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHtsEvaluation503"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.getCaRecord(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new Correct();
            //System.out.println(req.toString());
            logger.error(e.getMessage(), e);
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/getClsLetter", method = RequestMethod.PUT)
    public @ResponseBody CaClsLetterResponseDTO getCaClsLetter(@RequestBody CaClsLetterRequestDTO req) {
        CaClsLetterResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsDiscrepancy336"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.getCaClsLetter(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CaClsLetterResponseDTO();
            //System.out.println(req.toString());
            logger.error(e.getMessage(), e);
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/isTaskPlansCompleted", method = RequestMethod.PUT)
    public @ResponseBody ResponseDTO isTaskPlansCompleted(@RequestBody Correct req) {
        ResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsFollowup336"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = correctiveActionService.isTaskPlansCompletedForCa(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ResponseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/getCa6MPopupData", method = RequestMethod.PUT)
    public @ResponseBody Ca6MPopupDataDTO getCa6MPopupData(@RequestBody CaClsLetterRequestDTO req) {
        Ca6MPopupDataDTO response = null;
        //this end-point is being called from a find-form component tip-ca6m-popup
        try {
            response = correctiveActionService.getCa6MPopupData(req);
        } catch (Exception e) {
            response = new Ca6MPopupDataDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/saveCa6MPopupData", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO saveCa6MPopupData(@RequestBody Ca6MPopupDataDTO req) {
        BaseDTO response = null;
        //this end-point is being called from a find-form component tip-ca6m-popup
        try {
            response = correctiveActionService.saveCa6MPopupData(req);
        } catch (Exception e) {
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/getCaSupplierRecoveryDocumentTypes", method = RequestMethod.PUT)
    public @ResponseBody CaSupplierRecoveryDataDTO getCaSupplierRecoveryDocumentTypes(@RequestBody CaClsLetterRequestDTO req) {
        CaSupplierRecoveryDataDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsCauseCorrect336", "CAtsDiscrepancy336"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = correctiveActionService.getCaSupplierRecoveryDocumentTypes(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CaSupplierRecoveryDataDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/getCaSupplierRecoveryPopupData", method = RequestMethod.PUT)
    public @ResponseBody CaSupplierRecoveryDataDTO getCaSupplierRecoveryPopupData(@RequestBody CaClsLetterRequestDTO req) {
        CaSupplierRecoveryDataDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaProcess1"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = correctiveActionService.getCaSupplierRecoveryPopupData(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CaSupplierRecoveryDataDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/saveCaSupplierRecoveryPopupData", method = RequestMethod.PUT)
    public @ResponseBody CaSupplierRecoveryDataDTO saveCaSupplierRecoveryPopupData(@RequestBody caSupplierRecoverySaveRequestDTO req) {
        CaSupplierRecoveryDataDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaProcess1"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = correctiveActionService.saveCaSupplierRecoveryPopupData(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CaSupplierRecoveryDataDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/getCaProcessReportSetup", method = RequestMethod.PUT)
    public @ResponseBody CaProcessReportSetupResponse getCaProcessReportSetup(@RequestBody CaProcessReportSetupRequest req) {
        CaProcessReportSetupResponse response = null;
        //This end-point is not being called from front-end
        try {
            response = correctiveActionReportService.getCaProcessReportSetup(req);
        } catch (Exception e) {
            response = new CaProcessReportSetupResponse();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }

    @RequestMapping(value = "/ca/CAtoNCRelation", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadCaToNcRelationReport(@RequestBody CAToNCRelationRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaRelaCaToNcRpt112"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                ReportResponseDTO attachment = correctiveActionReportService.generateCaToNcRelationReport(req);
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
    
    @RequestMapping(value = "/ca/report/history", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadCahistory(@RequestBody CaHistoryReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaHistoryRpt112"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                ReportResponseDTO attachment = correctiveActionReportService.generateCaHistoryReport(req);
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

    @RequestMapping(value = "/ca/caToAmRelation", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadNcToChRelationReport(@RequestBody CAToAMRelationRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaRelaCaToAmRpt112"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                ReportResponseDTO attachment = correctiveActionReportService.generateCaToAmRelationReport(req);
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

    @RequestMapping(value = "/ca/caResponsePending", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadCaResponsePendingReport(@RequestBody CAResponsePendingRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaRespPendRpt112"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                ReportResponseDTO attachment = correctiveActionReportService.generateCaResponsePendingReport(req);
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
    
    @RequestMapping(value = "/ca/getCaTypesForReport", method = RequestMethod.PUT)
    public @ResponseBody CaTypesForReportResponseDTO getCaTypesForReport(@RequestBody BaseRequestDTO req) {
        CaTypesForReportResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaActionPendRpt112", "CAfrmCaAgingRpt112", "CAfrmCaRespPendRpt112", "CAfrmCaHistoryRpt112", "CAfrmCaListCaRpt112", "CAfrmCaParetoRpt112"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionReportService.getCaTypesForReport(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CaTypesForReportResponseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }

     
    @RequestMapping(value = "/ca/report/actionPending", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadCaActionPending(@RequestBody CaReportsActionPendingRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaActionPendRpt112"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                ReportResponseDTO attachment = correctiveActionReportService.generateCaActionPendingReport(req);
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

    @RequestMapping(value = "/ca/getCaAssociatedPartNumbersList", method = RequestMethod.PUT)
    public @ResponseBody CaAssociatedPartsListResponseDTO getCaAssociatedPartNumbersList(@RequestBody CaAssociatedPartsListRequestDTO request) {
        CaAssociatedPartsListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaProcess1"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = correctiveActionService.getCaAssociatedPartNumbersList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CaAssociatedPartsListResponseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }

    @RequestMapping(value = "/ca/saveCaAssociatedPartNumber", method = RequestMethod.PUT)
    public @ResponseBody CaAssociatedPartsResponseDTO saveCaAssociatedPartNumber(@RequestBody CaAssociatedPartsRequestDTO request) {
        CaAssociatedPartsResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaProcess1"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = correctiveActionService.saveCaAssociatedPartNumber(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CaAssociatedPartsResponseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }

    @RequestMapping(value = "/ca/deleteCaAssociatedPartNumber", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO deleteCaAssociatedPartNumber(@RequestBody CaAssociatedPartsRequestDTO request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaProcess1"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = correctiveActionService.deleteCaAssociatedPartNumber(request);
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

    @RequestMapping(value = "ca/updateActionHistory", method = RequestMethod.PUT)
    public @ResponseBody CaActionHistoryListResponseDTO updateActionHistory(@RequestBody CaActionHistoryRequestDTO request) {
        CaActionHistoryListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaProcess1"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = correctiveActionService.updateActionHistory(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            response = new CaActionHistoryListResponseDTO();
            logger.error(ex.getMessage(), ex);
            response.setMessage(ex.getMessage());
        }
        return response;
    }

    @PutMapping("/ca/getCaTypesToGenerateCa")
    public CaTypesResponseDTO getCaTypesToGenerateCa(@RequestBody CaTypesRequestDTO req) {
        CaTypesResponseDTO response = new CaTypesResponseDTO();
        try {
            Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
            String[] menuAccessMapValues = {"CAfrmCaProcess1"};
            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = correctiveActionService.getCaTypesToGenerateCa(req);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            response.setMessage(ex.getMessage());
        }
        return response;
    }
 }
