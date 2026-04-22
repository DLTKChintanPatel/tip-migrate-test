// LINT_TAG 4A8BD2D822A24D372D987C107855EE10D58A343C0A317ED7708552C50BED2EC5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.aspect.LoggableList;
import com.tiptech.tipqadatamodel.aspect.LoggableProcessScreen;
import com.tiptech.tipqadatamodel.dao.DMDocumentDAO;
import com.tiptech.tipqadatamodel.dao.DMTypeDAO;
import com.tiptech.tipqadatamodel.dao.DmApprDAO;
import com.tiptech.tipqadatamodel.dao.DmNotificationDAO;
import com.tiptech.tipqadatamodel.domain.DmAging;
import com.tiptech.tipqadatamodel.domain.DmAppr;
import com.tiptech.tipqadatamodel.domain.DmChildDocs;
import com.tiptech.tipqadatamodel.domain.DmDocumentToKeyword;
import com.tiptech.tipqadatamodel.domain.DmNotifications;
import com.tiptech.tipqadatamodel.domain.DmTypeExtHist;
import com.tiptech.tipqadatamodel.domain.DmTypeHist;
import com.tiptech.tipqadatamodel.domain.DmTypePageHeaderRequestDTO;
import com.tiptech.tipqadatamodel.domain.DmTypeToAprovals;
import com.tiptech.tipqadatamodel.domain.DmTypeToCatRel;
import com.tiptech.tipqadatamodel.dto.ApplyDMTemplateRequestDTO;
import com.tiptech.tipqadatamodel.dto.ApplyDMTemplateResponseDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.DMDocumentQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.DMTypeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.DMTypeRespListResponseDTO;
import com.tiptech.tipqadatamodel.dto.DMTypeResponseDTO;
import com.tiptech.tipqadatamodel.dto.DMViewerBUResponseDTO;
import com.tiptech.tipqadatamodel.dto.DmApprRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmApprovalsListResponseDTO;
import com.tiptech.tipqadatamodel.dto.DmAttachmentToRiLinkRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmChildDocsRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmChildDocsResponseDTO;
import com.tiptech.tipqadatamodel.dto.DmCreateAttachmentWithoutContentDTO;
import com.tiptech.tipqadatamodel.dto.DmCreateMultipleResponseDTO;
import com.tiptech.tipqadatamodel.dto.DmCreateRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentHistoryResponseDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentListResultDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentManagementRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentResultDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentReverseRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentSecondaryDocRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentToKeywordRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmGetDocumentSubscriptionRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmGetDocumentSubscriptionRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.DmLoadProcessedChildDocumentsRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmLoadProcessedChildDocumentsResponseDTO;
import com.tiptech.tipqadatamodel.dto.DmNotificationsRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmRecordGetRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmRecordGetResponseDTO;
import com.tiptech.tipqadatamodel.dto.DmReportHeaderPrintRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmTypeHistoryRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmTypeHistoryResponseDTO;
import com.tiptech.tipqadatamodel.dto.DmTypeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmTypeRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmTypeToAprovalsRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmTypeToAprovalsResponseDTO;
import com.tiptech.tipqadatamodel.dto.DmTypeToCatRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmTypeToCatRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.DmTypeToCategoryRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmUpdateSubscriptionRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmValidateFilesRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmWhereUsedChangeRequestDTO;
import com.tiptech.tipqadatamodel.dto.DocumentFamilyViewRequestDTO;
import com.tiptech.tipqadatamodel.dto.DocumentFamilyViewResponseDTO;
import com.tiptech.tipqadatamodel.dto.GEscalationDocumentQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.dmPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.DMVoidDocumentRequestDTO;
import com.tiptech.tipqaservices.dto.DmApprResponseListDTO;
import com.tiptech.tipqaservices.dto.DmApprovalCommentsRequestDTO;
import com.tiptech.tipqaservices.dto.DmApprovalsListRequestDTO;
import com.tiptech.tipqaservices.dto.DmChildListResponseDTO;
import com.tiptech.tipqaservices.dto.DmDcoumentManagementResponseDTO;
import com.tiptech.tipqaservices.dto.DmDocumentCheckInOutRequestDTO;
import com.tiptech.tipqaservices.dto.DmDocumentNextStatusResponseDTO;
import com.tiptech.tipqaservices.dto.DmNotificationsListResponseDTO;
import com.tiptech.tipqaservices.dto.DmNotificationsResponseDTO;
import com.tiptech.tipqaservices.dto.DmSortApprovalRequestDTO;
import com.tiptech.tipqaservices.dto.DmTypeDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.DmTypeResponseDTO;
import com.tiptech.tipqaservices.dto.DmWhereUsedRequestDTO;
import com.tiptech.tipqaservices.dto.DmWhereUsedResponseDTO;
import com.tiptech.tipqaservices.dto.GEscalationResponseDTO;
import com.tiptech.tipqaservices.dto.GetDmEscalationListRequestDTO;
import com.tiptech.tipqaservices.dto.GetDmEscalationListResponseDTO;
import com.tiptech.tipqaservices.dto.ReassignDmRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignDmResponseDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.dto.UpdateDmEscalationRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateDmEscalationResponseDTO;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.service.DMDocumentService;
import com.tiptech.tipqaservices.service.RecordLockingService;
import com.tiptech.tipqaservices.service.UserInfo;
import com.tiptech.tipqaservices.service.UserService;
import com.tiptech.tipqaweb.service.PushNotificationService;
import com.tiptech.dela.service.DelaDocumentIndexingService;
import org.springframework.context.annotation.Lazy;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import jakarta.servlet.ServletContext;
import jakarta.servlet.http.HttpServletRequest;
import java.util.ArrayList;
import java.util.List;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.service.DmNotificationsListDTO;
import com.tiptech.tipqaservices.service.DmNotificationListRequestDTO;

import static java.util.Objects.isNull;

/**
 *
 * @author Anand
 */
@RestController(value = "DMDocumentController")
public class DMDocumentController {
    
    final static Logger logger = LogManager.getLogger(DMDocumentController.class);
    
    @Autowired
    private DMDocumentService dmDocumentService;
    
    @Autowired
    private DMTypeDAO dmTypeDAO;
    
    @Autowired
    private DMDocumentDAO dmDocumentDAO;
    
    @Autowired
    private  DmApprDAO dmApprDAO;
    
    @Autowired
    private DmNotificationDAO dmNotificationsDAO;
    
    @Autowired
    private RecordLockingService recordLockingService;

    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private UserService userService;
    
    @Autowired
    ServletContext context;

    @Autowired
    private PushNotificationService pushNotificationService;

    @Autowired
    @Lazy
    private DelaDocumentIndexingService delaDocumentIndexingService;

    @Autowired
    private HttpSession httpSession;

    @LoggableList
    @RequestMapping(value = "/dv/dmDocumentList", method = RequestMethod.PUT)
    public @ResponseBody
    DmDocumentListResultDTO getDmDocumentList(@RequestBody DMDocumentQueryRequestDTO req) {
        //No key available Module DM Viewer
        DmDocumentListResultDTO response = null;
        List<DmDocumentResultDTO> resultList = null;
        try {
            if (req.validate()) {
                response = new DmDocumentListResultDTO();
                resultList = dmDocumentService.getDmDocumentList(req);
                response.setResultList(resultList);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DmDocumentListResultDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/getDmViewerBusinessUnitObjList", method = RequestMethod.PUT)
    public @ResponseBody
    DMViewerBUResponseDTO getDmViewerBusinessUnitObjList(@RequestBody DMDocumentQueryRequestDTO req) {
        //No key available Module DM Viewer
        DMViewerBUResponseDTO response = null;
        try{
            response = dmDocumentService.getDmViewerBusinessUnitObjList(req);
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new DMViewerBUResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }
    
    @RequestMapping(value = "/dm/pwAdmin", method = RequestMethod.PUT)
    public @ResponseBody
    dmPwAdminResponseDTO getDmadmin(@RequestBody pwAdminRequestDTO request) {
        dmPwAdminResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmGMotd326", "DMfrmDmProcess646", "SRfrmSupplier3"};
        try {
            if( (!isNull(request.getForDmViewerQuery()) && request.getForDmViewerQuery() == Boolean.TRUE) || StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request.validate()) {
                    response = dmDocumentService.getPwadmin(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new dmPwAdminResponseDTO();
            //System.out.println(request.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/dm/dmType", method = RequestMethod.PUT)
    public @ResponseBody
    DMTypeResponseDTO getDmType(@RequestBody DmTypeRequestDTO request) {
        DMTypeResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDMSessionVars646", "SRfrmSupplier3"};
        try {
            if(request.getUnAuthorizedDmViewer() || StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request.validate()) {
                    response = dmDocumentService.getDmType(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new DMTypeResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/dm/dmTypeList", method = RequestMethod.PUT)
    public @ResponseBody
    DMTypeListResponseDTO getDmTypeList(@RequestBody DmTypeListRequestDTO request) {
        DMTypeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");

        String[] menuAccessMapValues = {"DMfrmDmVoid657", "SRfrmSupplier3"};
        try {
            if (request.getForDmViewerQuery() || request.isForDmFindForm()) {
                response = dmDocumentService.getDmTypeList(request);
            } else {
                if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                    if (request.validate()) {
                        response = dmDocumentService.getDmTypeList(request);
                    }
                }else {
                    throw new IllegalStateException("Unauthorized Access");
                }
            }
        } catch (Exception e) {
            response = new DMTypeListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/dm/getDocumentFamilyView", method = RequestMethod.PUT)
    public DocumentFamilyViewResponseDTO getTraceableIndenturedView(@RequestBody DocumentFamilyViewRequestDTO req) throws Exception {
        DocumentFamilyViewResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMtsEvaluation659", "DMfrmDmProcess646"};
        try {
            if(req.getUnAuthorizedDmViewer() || StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = dmDocumentService.getDocumentFamilyView(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DocumentFamilyViewResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/dm/getDocumentFamilyViewAll", method = RequestMethod.PUT)
    public DocumentFamilyViewResponseDTO getTraceableIndenturedViewAll(@RequestBody DocumentFamilyViewRequestDTO req) throws Exception {
        DocumentFamilyViewResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmProcess646"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = dmDocumentService.getDocumentFamilyViewAll(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DocumentFamilyViewResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/dm/applyTemplate", method = RequestMethod.PUT)
    public @ResponseBody
    ApplyDMTemplateResponseDTO applyDMTemplate(@RequestBody ApplyDMTemplateRequestDTO req) {
        ApplyDMTemplateResponseDTO response = null;
        //this end-point is being called from find-form component tip-attachment-bar-dm-insert
        try {
            if(req != null && req.validate()) {
                response = dmDocumentService.applyDMTemplate(req);
                if(response.getMessage() != null) {
                    logger.error(response.getMessage());
                }
            }
        } catch(Exception e) {
            response = new ApplyDMTemplateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/dm/saveOrUpdateDmType", method = RequestMethod.PUT)
    public DmTypeResponseDTO saveOrUpdateDmType(@RequestBody DmTypePageHeaderRequestDTO request) throws Throwable {
        DmTypeResponseDTO dmType = new DmTypeResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmType651"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                dmType = dmDocumentService.saveOrUpdateDmType(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            dmType.setMessage(e.getMessage());
            dmType.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return dmType;
    }
    
    @RequestMapping(value = "/dm/getDmVoidDocumentList", method = RequestMethod.PUT)
    public GEscalationResponseDTO getDmVoidDocumentList(@RequestBody GEscalationDocumentQueryRequestDTO req) throws Exception {
        GEscalationResponseDTO response = null;
        //This end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                response = dmDocumentService.getDmVoidDocumentList(req);
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GEscalationResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/dm/fetchDmVoidDocumentList", method = RequestMethod.PUT)
    public GEscalationResponseDTO fetchDmVoidDocumentList(@RequestBody GEscalationDocumentQueryRequestDTO req) throws Exception {
        GEscalationResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmVoid657"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = dmDocumentService.fetchDmVoidDocumentList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GEscalationResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/dm/voidDocument", method = RequestMethod.PUT)
    public BaseDTO voidDocument(@RequestBody DMVoidDocumentRequestDTO req) throws Exception, Throwable {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmVoid657", "GTfrmGtMaintBase231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = dmDocumentService.voidDocument(req);
                    // Immediately remove from DELA index on successful void (TC-0031 / DEF-015)
                    if (response != null && response.getMessage() == null
                            && req.getDmDocument() != null) {
                        delaDocumentIndexingService.removeDocumentForBu(
                            String.valueOf(req.getDmDocument().getDmsn()),
                            req.getDmDocument().getBusinessUnit()
                        );
                    }
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/dm/getDmNumberVoidDocumentList", method = RequestMethod.PUT)
    public GEscalationResponseDTO getDmNumberVoidDocumentList(@RequestBody GEscalationDocumentQueryRequestDTO req) throws Exception {
        GEscalationResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                response = dmDocumentService.getDmNumberVoidDocumentList(req);
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GEscalationResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/dm/getDmTypeDocumentList", method = RequestMethod.PUT)
    public DMTypeRespListResponseDTO getDmTypeDocumentList(@RequestBody DmTypeListRequestDTO req) throws Exception {
        DMTypeRespListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmType651", "DMfrmDmProcess646"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = dmDocumentService.getDMTypesToCreate(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DMTypeRespListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/dm/updateDmVoidDocument", method = RequestMethod.PUT)
    public ResultDTO updateDmVoidDocument(@RequestBody GEscalationDocumentQueryRequestDTO req) throws Exception, Throwable {
        ResultDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                response = dmDocumentService.updateVoidDocument(req);
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ResultDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "dm/deleteDmType", method = RequestMethod.PUT)
    public ResultDTO deleteDmType(@RequestBody DmTypeDeleteRequestDTO req) {
        ResultDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmType651"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = dmDocumentService.deleteDmType(req);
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

    @RequestMapping(value = "/dm/saveOrUpdateDmTypeToApprovals", method = RequestMethod.PUT)
    public ResultDTO saveOrUpdateDmTypeToApprovals(@RequestBody DmTypeToAprovalsRequestDTO request) throws Throwable {
        ResultDTO response = new ResultDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmType651"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = dmDocumentService.saveOrUpdateDmTypeToApprovals(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ResultDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "dm/deleteDmTypeToApprovals", method = RequestMethod.PUT)
    public ResultDTO deleteDmTypeToApprovals(@RequestBody DmTypeToAprovals req) {
        ResultDTO response = new ResultDTO();
        boolean isDeleted = false;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmType651"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    isDeleted = dmTypeDAO.deleteDmTypeToApprovals(req.getApprovalGroup(), req.getBusinessUnit());
                    if (isDeleted) {
                        response.setSuccess(isDeleted);
                        response.setMessage("RECORD_DELETED");
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                    }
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
    
    @RequestMapping(value = "/dm/getDmTypeToAprovalsList", method = RequestMethod.PUT)
    public DmTypeToAprovalsResponseDTO getDmTypeToAprovalsList(@RequestBody DmTypeRequestDTO req) throws Exception {
        DmTypeToAprovalsResponseDTO response = new DmTypeToAprovalsResponseDTO();
        List<DmTypeToAprovals> getDmTypeAprovals = new ArrayList<>();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmType651"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    getDmTypeAprovals = dmTypeDAO.getDmTypeAprovals(req.getBusinessUnit(), req.getDmType());
                    response.setDmTypeToAprovalsList(getDmTypeAprovals);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DmTypeToAprovalsResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/dm/saveOrUpdateDmTypeToCatRel", method = RequestMethod.PUT)
    public ResultDTO saveOrUpdateDmTypeToCatRel(@RequestBody DmTypeToCatRelRequestDTO request) throws Throwable {
        ResultDTO response = new ResultDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmType651"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = dmDocumentService.saveOrUpdateDmTypeToCatRel(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ResultDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "dm/deleteDmTypeToCatRel", method = RequestMethod.PUT)
    public ResultDTO deleteDmTypeToCatRel(@RequestBody DmTypeToCatRel req) {
        ResultDTO response = new ResultDTO();
        boolean isDeleted = false;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmType651"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    isDeleted = dmTypeDAO.deleteDmTypeToCatRel(req.getDmCategory(), req.getBusinessUnit());
                    if (isDeleted) {
                        response.setSuccess(isDeleted);
                        response.setMessage("RECORD_DELETED");
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                    }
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

    @RequestMapping(value = "/dm/getDmTypeToCatRelList", method = RequestMethod.PUT)
    public List<DmTypeToCategoryRelRequestDTO> getDmTypeToCatRelList(@RequestBody DmTypeRequestDTO req) throws Exception {
        DmTypeToCatRelResponseDTO response = new DmTypeToCatRelResponseDTO();
        List<DmTypeToCategoryRelRequestDTO> dmTypeToCatRel = new ArrayList<>();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmType651"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    dmTypeToCatRel = dmTypeDAO.getDmTypeToCatRelList(req.getBusinessUnit(), req.getDmType());
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
           
        } catch (Exception e) { 
            logger.error(e.getMessage(), e);
            response = new DmTypeToCatRelResponseDTO();
            response.setMessage(e.getMessage());
        }
        return dmTypeToCatRel;
    }
    
    @RequestMapping(value = "/dm/getDmTypeHistoryList", method = RequestMethod.PUT)
    public DmTypeHistoryResponseDTO getDmTypeHistoryList(@RequestBody DmTypeHistoryRequestDTO req) throws Exception, Throwable {
        DmTypeHistoryResponseDTO response = new DmTypeHistoryResponseDTO();
        List<DmTypeHist> dmTypeHistList = new ArrayList<>();
        List<DmTypeExtHist> dmTypeExtHistList = new ArrayList<>();
        Long dmTypePk = 0L;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmType651"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    dmTypeHistList = dmTypeDAO.getDmTypeHistoryList(req.getBusinessUnit(), req.getDmType());
                    if (!dmTypeHistList.isEmpty()) {
                        dmTypePk = dmTypeHistList.get(0).getDmTypePk();
                    }
                    dmTypeExtHistList = dmTypeDAO.getDmTypeExtHistoryList(req.getBusinessUnit(), dmTypePk);
                }
//            if(!req.isGetDmTypeFromHist()){
                response.setDmTypeHistList(dmTypeHistList);
                response.setDmTypeExtHistList(dmTypeExtHistList);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
//            }else{
//                DmType dmType = new DmType();
//                PropertyHelper.copyProperties(dmTypeHistList.get(0), dmType);
//                dmType.setRevision(dmType.getRevision()+1);
//                dmType.setDmTypePk(0);
//                DmType dmType1 = dmTypeDAO.saveOrUpdateDmType(dmType);
//                PropertyHelper.copyProperties(dmType1, dmTypeHistList.get(0));
//                List<DmTypeHist> dmTypeHistList1 = new ArrayList<>();
//                dmTypeHistList1.add(dmTypeHistList.get(0));
//                response.setDmTypeHistList(dmTypeHistList1);// here we need to add revision puls 1 in front end
//            }
//            
        } catch (Exception e) { 
            logger.error(e.getMessage(), e);
            response = new DmTypeHistoryResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/dm/saveOrUpdateDmDocumentToKeyword", method = RequestMethod.PUT)
    public ResultDTO saveOrUpdateDmDocumentToKeyword(@RequestBody DmDocumentToKeywordRequestDTO request) throws Throwable {
        ResultDTO response = new ResultDTO();
        //this end-point is not in use
        try {
             if (request != null) {
            //response = dmDocumentService.saveOrUpdateDmDocumentToKeyword(request);
             }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ResultDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/dm/deleteDmDocumentToKeyword", method = RequestMethod.PUT)
    public ResultDTO deleteDmDocumentToKeyword(@RequestBody DmDocumentToKeyword request) throws Throwable {
        ResultDTO response = new ResultDTO();
        boolean isDeleted = false;
        //this end-point is not being called from front-end
        try {
            isDeleted = dmDocumentDAO.deleteDmDocumentToKeyword(request.getKeyword(),request.getDmsn());
            if (isDeleted) {
                response.setSuccess(isDeleted);
                response.setMessage("RECORD_DELETED");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ResultDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/dm/uploadDmDocument", method = RequestMethod.POST, consumes = {"multipart/form-data"})
    public DmCreateAttachmentWithoutContentDTO uploadDmDocument(@RequestParam(name = "file", required = false) MultipartFile file, @RequestParam(name = "documentStoredAs", required = false) String documentStoredAs, @RequestParam(name = "businessUnit", required = false) String businessUnit) {
        DmCreateAttachmentWithoutContentDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmProcess646", "DMtsEvaluation659", "DMfrmDmType651", "SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = dmDocumentService.uploadDmCreateAttachment(file, documentStoredAs, businessUnit);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DmCreateAttachmentWithoutContentDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/dm/saveOrUpdateDmDocument", method = RequestMethod.PUT)
    public DmDcoumentManagementResponseDTO saveOrUpdateDmDocument(@RequestBody DmDocumentManagementRequestDTO request) throws Throwable {
        DmDcoumentManagementResponseDTO dmDocument = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmType651", "DMfrmDmProcess646", "DMtsApprovals659", "DMtsEvaluation659", "DMtsRelease659"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null) {
                    dmDocument = dmDocumentService.saveOrUpdateDmDocument(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            dmDocument = new DmDcoumentManagementResponseDTO();
            dmDocument.setMessage(e.getMessage());
            dmDocument.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return dmDocument;
    }
    
    @RequestMapping(value = "/dm/checkInCheckOutDmDocument", method = RequestMethod.PUT)
    public DmDcoumentManagementResponseDTO checkInCheckOutDmDocument(@RequestBody DmDocumentCheckInOutRequestDTO request) throws Throwable {
        DmDcoumentManagementResponseDTO dmDocument = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMtsEvaluation659", "DMfrmDmProcess646"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null) {
                    dmDocument = dmDocumentService.checkInCheckOutDmDocument(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            dmDocument = new DmDcoumentManagementResponseDTO();
            dmDocument.setMessage(e.getMessage());
            dmDocument.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return dmDocument;
    }
        
    @RequestMapping(value = "/dm/saveOrUpdateDmChildDocument", method = RequestMethod.PUT)
    public DmChildListResponseDTO saveOrUpdateDmChildDocument(@RequestBody DmChildDocsRequestDTO req) throws Throwable {
        DmChildListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMtsEvaluation659", "DMfrmDmProcess646"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = dmDocumentService.saveOrUpdateDmChildDocument(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            String message = e.getMessage();
            if (StringUtils.isEmpty(message)) {
                message = e.getClass().getName();
            }
            response = new DmChildListResponseDTO();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/dm/deleteDmChildDocument", method = RequestMethod.PUT)
    public ResultDTO deleteDmChildDocument(@RequestBody DmChildDocs request) throws Throwable {
        ResultDTO response = new ResultDTO();
        boolean isDeleted = false;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMtsEvaluation659", "DMfrmDmProcess646"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                isDeleted = dmDocumentDAO.deleteDmChildDocument(request);
                if (isDeleted) {
                    response.setSuccess(isDeleted);
                    response.setMessage("RECORD_DELETED");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ResultDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
     @RequestMapping(value = "/dm/getDmChildDocumentList", method = RequestMethod.PUT)
    public List<DmChildDocsResponseDTO> getDmChildDocumentList(@RequestBody DmChildDocs req) throws Exception {
        ResultDTO response = new ResultDTO();
        List<DmChildDocsResponseDTO> dmChildDocs = new ArrayList<>();
        //this end-point is not being called from front-end
        try {
            if (req != null) {
                dmChildDocs = dmDocumentDAO.getDmChildDocsList(req.getDmsn(),req.getBusinessUnit());
            }
           
        } catch (Exception e) { 
            logger.error(e.getMessage(), e);
            response = new ResultDTO();
            response.setMessage(e.getMessage());
        }
        return dmChildDocs;
    }
   
    @RequestMapping(value = "/dm/getDmNotifications", method = RequestMethod.PUT)
    public DmNotificationsListResponseDTO getDmNotifications(@RequestBody DmNotificationsRequestDTO req) {
         DmNotificationsListResponseDTO response = null;
         //this end-point is not being called from front-end
        try {
           if (req != null) {
            response = dmDocumentService.getDmNotifications(req);
           }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new DmNotificationsListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/dm/saveOrUpdateDmNotifications", method = RequestMethod.PUT)
    public DmNotificationsResponseDTO saveOrUpdateDmNotifications(@RequestBody DmNotificationsRequestDTO request) throws Throwable {
        DmNotificationsResponseDTO response = new DmNotificationsResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMtsRelease659", "DMfrmDmType651", "DMfrmDmProcess646"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null) {
                    response = dmDocumentService.saveOrUpdateDmNotifications(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DmNotificationsResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/dm/deleteDmNotifications", method = RequestMethod.PUT)
    public ResultDTO deleteDmNotications(@RequestBody DmNotifications request) throws Throwable {
        ResultDTO response = new ResultDTO();
        boolean isDeleted = false;
        //this end-point is not being called from front-end
        try {
            isDeleted = dmNotificationsDAO.deleteDmNotifications(request.getDmsn(),request.getApprovalGroup(),request.getBusinessUnit());
            if (isDeleted) {
                response.setSuccess(isDeleted);
                response.setMessage("RECORD_DELETED");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ResultDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
	
	//Approvals
   
         @RequestMapping(value = "/dm/getDmAppr", method = RequestMethod.PUT)
    public DmApprResponseListDTO getDmAppr(@RequestBody DmApprRequestDTO req) {
         DmApprResponseListDTO response = null;
         //this end-point is not being called from front-end
        try {
           if (req != null) {
            response = dmDocumentService.getDmAppr(req);
           }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new DmApprResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }  
      
     @RequestMapping(value = "/dm/saveOrUpdateDmAppr", method = RequestMethod.PUT)
    public DmDocumentNextStatusResponseDTO saveOrUpdateDmAppr(@RequestBody DmApprRequestDTO request) throws Throwable {
        DmDocumentNextStatusResponseDTO response = new DmDocumentNextStatusResponseDTO();
         Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
         String[] menuAccessMapValues = {"DMtsApprovals659", "DMfrmDmType651", "DMfrmDmProcess646"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = dmDocumentService.saveOrUpdateDmAppr(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DmDocumentNextStatusResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/dm/deleteAppr", method = RequestMethod.PUT)
    public ResultDTO deleteDmAppr(@RequestBody DmAppr request) throws Throwable {
        ResultDTO response = new ResultDTO();
        boolean isDeleted = false;
        //this end-point is not being called from front-end
        try {
            isDeleted = dmApprDAO.deleteDmAppr(request.getDmsn(),request.getPresp(),request.getBusinessUnit());
            if (isDeleted) {
                response.setSuccess(isDeleted);
                response.setMessage("RECORD_DELETED");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ResultDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
     @RequestMapping(value = "/dm/getDmChildHistDocumentList", method = RequestMethod.PUT)
    public List<DmChildDocsResponseDTO> getDmChildHistDocumentList(@RequestBody DmChildDocs req) throws Exception {
        ResultDTO response = new ResultDTO();
        List<DmChildDocsResponseDTO> dmChildDocsHist = new ArrayList<>();
         //this end-point is not being called from front-end
        try {
            if (req != null) {
                dmChildDocsHist = dmDocumentDAO.getDmChildDocsHistList(req.getDmsn(),req.getChildDmsn(),req.getBusinessUnit());
            }
           
        } catch (Exception e) { 
            logger.error(e.getMessage(), e);
            response = new ResultDTO();
            response.setMessage(e.getMessage());
        }
        return dmChildDocsHist;
        
    }

    @RequestMapping(value = "/dm/documentLoadProcessedChildDocuments", method = RequestMethod.PUT)
    public DmLoadProcessedChildDocumentsResponseDTO documentLoadProcessedChildDocuments(@RequestBody DmLoadProcessedChildDocumentsRequestDTO req) throws Exception, Throwable {
        DmLoadProcessedChildDocumentsResponseDTO response = new DmLoadProcessedChildDocumentsResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmProcess646"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = dmDocumentService.documentLoadProcessedChildDocuments(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DmLoadProcessedChildDocumentsResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
     @RequestMapping(value = "/dm/documentProcessToNextStatus", method = RequestMethod.PUT)
    public DmDocumentNextStatusResponseDTO documentProcessToNextStatus(@RequestBody DmDocumentRequestDTO req) throws Exception, Throwable {
        DmDocumentNextStatusResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmProcess646", "DMtsEvaluation659", "DMtsRelease659"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    RecordLockingResponseDTO lockRes = recordLockingService.lockRecord(req.getDmsn(), "DM", userInfo.getLoginId(), req.getBusinessUnit(), false);
                    if (lockRes.isSuccess()) {
                        pushNotificationService.publish("DM" + req.getDmsn() + req.getBusinessUnit(), lockRes.getLockStatus());
                    } else {
                        response = new DmDocumentNextStatusResponseDTO();
                        response.setMessage("UNABLE_TO_GET_LOCK");
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                        return response;
                    }

                    response = dmDocumentService.documentProcessToNextStatus(req);

                    lockRes = recordLockingService.unLockRecord(req.getDmsn(), "DM", userInfo.getLoginId(), req.getBusinessUnit());
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DmDocumentNextStatusResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/dm/reassignDmDocument", method = RequestMethod.PUT)
    public ReassignDmResponseDTO reassignDmDocument(@RequestBody ReassignDmRequestDTO req) throws Exception, Throwable {
        ReassignDmResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmProcess646", "DMfrmDmType651"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = dmDocumentService.reassignDmDocument(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ReassignDmResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "dm/saveUpdateDmApprovalComments", method = RequestMethod.PUT)
    public @ResponseBody
    ReassignDmResponseDTO saveUpdateDmApprovalComments(@RequestBody DmApprovalCommentsRequestDTO req) throws Throwable {
        ReassignDmResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                response = dmDocumentService.saveUpdatedDmApprovalComments(req);
            }
        } catch (Exception e) {
            response = new ReassignDmResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "dm/sortDmApprovals", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO sortDmApprovals(@RequestBody DmSortApprovalRequestDTO req) throws Throwable {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMtsApprovals659", "DMfrmDmProcess646"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.getDmApprList() != null) {
                    response = dmDocumentService.sortDmApprovals(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            response = new BaseDTO();
            logger.error(ex.getMessage(), ex);
            response.setMessage(ex.getMessage());
        }
        return response;
    }
    @RequestMapping(value = "dm/ApprovalsList", method = RequestMethod.PUT)
    public @ResponseBody
    DmApprovalsListResponseDTO getDmApprovalsList(@RequestBody DmApprovalsListRequestDTO req) throws Throwable {
        DmApprovalsListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMtsApprovals659"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = dmDocumentService.getDmApprovalsList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
           response = new DmApprovalsListResponseDTO();
            logger.error(ex.getMessage(), ex);
            response.setMessage(ex.getMessage());
        }
        return response;
    }

    
 @RequestMapping(value = "/dm/queryDmDocList", method = RequestMethod.PUT)
    public @ResponseBody DmDocumentListResultDTO queryDmDocList(@RequestBody QueryRequestDTO req) {
        DmDocumentListResultDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmProcess646", "DMfrmDmType651"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = dmDocumentService.queryDmDocListPagination(req);
                } else {
                    response = new DmDocumentListResultDTO();
                    response.setMessage("Missing/Null parameters");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new DmDocumentListResultDTO();
            String message = org.apache.commons.lang3.StringUtils.isNotBlank(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
   @RequestMapping(value = "/dm/getDmDocumentReleasedList", method = RequestMethod.PUT)
   public DmDocumentHistoryResponseDTO getDmDocumentReleasedList(@RequestBody DmDocumentManagementRequestDTO req) throws Exception, Throwable {
        DmDocumentHistoryResponseDTO response = new DmDocumentHistoryResponseDTO();
        //this end-point is not being called from front-end
        try {
            if (req != null) {
                response = dmDocumentService.getDmDocumentReleasedList(req);
            }
        } catch (Exception e) { 
            logger.error(e.getMessage(), e);
            response = new DmDocumentHistoryResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/dm/getDmDocumentActionList", method = RequestMethod.PUT)
    public DmDocumentHistoryResponseDTO getDmDocumentActionList(@RequestBody DmDocumentManagementRequestDTO req) throws Exception, Throwable {
        DmDocumentHistoryResponseDTO response = new DmDocumentHistoryResponseDTO();
        List<DmAging> dmDocuActionList = new ArrayList<>();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmProcess646"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    dmDocuActionList = dmDocumentDAO.getDmDocumentActionList(req.getBusinessUnit(), req.getDmsn());
                }
                response.setDmDocumentActionList(dmDocuActionList);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) { 
            logger.error(e.getMessage(), e);
            response = new DmDocumentHistoryResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/dm/getDmEscalationList", method = RequestMethod.PUT)
    public GetDmEscalationListResponseDTO getDmEscalationList(@RequestBody GetDmEscalationListRequestDTO req) throws Exception, Throwable {
        GetDmEscalationListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmEscalation657"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = dmDocumentService.getDmEscalationList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetDmEscalationListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/dm/updateDmEscalationRecord", method = RequestMethod.PUT)
    public UpdateDmEscalationResponseDTO dmEscalationUpdate(@RequestBody UpdateDmEscalationRequestDTO req) throws Exception, Throwable {
        UpdateDmEscalationResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmEscalation657"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = dmDocumentService.dmEscalationUpdate(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new UpdateDmEscalationResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @LoggableProcessScreen
    @RequestMapping(value = "/dm/get", method = RequestMethod.PUT)
    public DmRecordGetResponseDTO getDmRecord(@RequestBody DmRecordGetRequestDTO req) throws Exception, Throwable {
        DmRecordGetResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmProcess646"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = dmDocumentService.getDmRecord(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DmRecordGetResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/dm/validateFiles", method = RequestMethod.PUT)
    public BaseDTO validateFiles(@RequestBody DmValidateFilesRequestDTO req) throws Exception, Throwable {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmProcess646"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = dmDocumentService.validateFiles(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/dm/createMultipleDmDocuments", method = RequestMethod.PUT)
    public DmCreateMultipleResponseDTO createMultipleDmDocuments(@RequestBody DmCreateRequestDTO req) throws Exception, Throwable {
        DmCreateMultipleResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmProcess646"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = dmDocumentService.createMultipleDmDocuments(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DmCreateMultipleResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "dm/documentReverse", method = RequestMethod.PUT)
    public DmDocumentNextStatusResponseDTO documentReverse(@RequestBody DmDocumentReverseRequestDTO req) throws Exception, Throwable {
        DmDocumentNextStatusResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmProcess646"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = dmDocumentService.documentReverse(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DmDocumentNextStatusResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "dm/getDocumentSubscriptionRel", method = RequestMethod.PUT)
    public DmGetDocumentSubscriptionRelResponseDTO getDocumentSubscriptionRel(@RequestBody DmGetDocumentSubscriptionRelRequestDTO req) throws Exception, Throwable {
        DmGetDocumentSubscriptionRelResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"APQfrmApqProcess1075", "CMfrmCmProcess1130", "DMfrmDmProcess646", "FMEfrmFmeProcess", "NCfrmNcProcess65", "RSKfrmRskProcess1114"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = dmDocumentService.getDocumentSubscriptionRel(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DmGetDocumentSubscriptionRelResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "dm/updateDmSubscription", method = RequestMethod.PUT)
    public DmGetDocumentSubscriptionRelResponseDTO updateDmSubscription(@RequestBody DmUpdateSubscriptionRelRequestDTO req) throws Exception, Throwable {
        DmGetDocumentSubscriptionRelResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmProcess646"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = dmDocumentService.updateDmSubscription(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DmGetDocumentSubscriptionRelResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/dm/updateSecondaryDmDocument", method = RequestMethod.PUT)
    public DmDcoumentManagementResponseDTO updateSecondaryDmDocument(@RequestBody DmDocumentSecondaryDocRequestDTO request) throws Throwable {
        DmDcoumentManagementResponseDTO dmDocument = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmProcess646", "DMtsEvaluation659"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null) {
                    dmDocument = dmDocumentService.updateSecondaryDmDocument(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            dmDocument = new DmDcoumentManagementResponseDTO();
            dmDocument.setMessage(e.getMessage());
            dmDocument.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return dmDocument;
    }
    
    @RequestMapping(value = "dm/lock", method = RequestMethod.PUT)
    public @ResponseBody RecordLockingResponseDTO lockAudit(@RequestBody DmRecordGetRequestDTO aRequest) {
        RecordLockingResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (aRequest != null && aRequest.validate()) {
                response = recordLockingService.lockRecord(aRequest.getDmsn(), "DM", aRequest.getLoginId(), aRequest.getBusinessUnit(), false);
                if(response.isSuccess()) {
                    pushNotificationService.publish("DM"+aRequest.getDmsn()+aRequest.getBusinessUnit(), response.getLockStatus());
                }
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
    
    @RequestMapping(value = "dm/unlock", method = RequestMethod.PUT)
    public @ResponseBody RecordLockingResponseDTO unlockAudit(@RequestBody DmRecordGetRequestDTO aRequest) {
        RecordLockingResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmProcess646", "DMtsApprovals659", "DMtsEvaluation659", "DMtsRelease659", "DMfrmDmType651"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate() && aRequest.getDmsn() != null && aRequest.getDmsn().longValue() > 0L) {
                    return recordLockingService.unLockRecord(aRequest.getDmsn(), "DM", aRequest.getLoginId(), aRequest.getBusinessUnit());
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
    
    @RequestMapping(value = "dm/unlockLogout", method = RequestMethod.PUT)
    public @ResponseBody RecordLockingResponseDTO dmUnlockLogout(@RequestBody DmRecordGetRequestDTO aRequest, HttpServletRequest request) {
        RecordLockingResponseDTO response = new RecordLockingResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmProcess646", "DMtsApprovals659", "DMtsEvaluation659", "DMtsRelease659", "DMfrmDmType651"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
                    userLoginRequestDTO.setLoginId(aRequest.getLoginId());
                    userLoginRequestDTO.setBusinessUnit(aRequest.getBusinessUnit());
                    userService.logout(userLoginRequestDTO, request.getRemoteHost(), context.getRealPath(""), EnumTypes.APPLICATION_ID.SQM.toString(), false, request.getSession().getId());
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

        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate() && aRequest.getDmsn() != null) {
                    recordLockingService.unLockRecord(aRequest.getDmsn(), "DM", aRequest.getLoginId(), aRequest.getBusinessUnit());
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
    
    @RequestMapping(value = "dm/printReportHeader", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> dmReportHeaderPrintFunction (@RequestBody DmReportHeaderPrintRequestDTO request) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmProcess646","DMtsEvaluation659"};
        try {
            if(request.isUnAuthorizedDmViewer() || StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    ReportResponseDTO attachment = dmDocumentService.generateDmHeaderReport(request);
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
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }

    @RequestMapping(value = "dm/linkDmAttachmentToRi", method = RequestMethod.PUT)
    public BaseDTO linkDmAttachmentToRi(@RequestBody DmAttachmentToRiLinkRequestDTO request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmProcess646","DMtsEvaluation659"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = dmDocumentService.linkDmAttachmentToRi(request);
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

    @RequestMapping(value = "dm/getDmNotificationList", method = RequestMethod.PUT)
    public DmNotificationsListDTO getDMNotificationList(@RequestBody DmNotificationListRequestDTO req) throws Exception, Throwable {
        DmNotificationsListDTO response = new DmNotificationsListDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmDmProcess646"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = dmDocumentService.getDmNotificationList(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DmNotificationsListDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/dm/getDmWhereUsedList", method = RequestMethod.PUT)
    public DmWhereUsedResponseDTO getDmWhereUsedList(@RequestBody DmDocumentManagementRequestDTO req) {
        DmWhereUsedResponseDTO response = new DmWhereUsedResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMtsWhereUsed659"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = dmDocumentService.getDmWhereUsedList(req);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            response = new DmWhereUsedResponseDTO();
            response.setMessage(ex.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/dm/updateDmWhereUsedList", method = RequestMethod.PUT)
    public BaseDTO updateDmWhereUsedList(@RequestBody DmWhereUsedRequestDTO req) {
        BaseDTO response = new BaseDTO();
        try {
            if (req != null) {
                response = dmDocumentService.updateDmWhereUsedList(req);
            }
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            response = new DmWhereUsedResponseDTO();
            response.setMessage(ex.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/dm/applyDmWhereUsedChanges", method = RequestMethod.PUT)
    public BaseDTO applyDmWhereUsedChanges(@RequestBody DmWhereUsedChangeRequestDTO req) {
        BaseDTO response = new BaseDTO();
        try {
            if (req != null) {
                response = dmDocumentService.applyDmWhereUsedChanges(req);
            }
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            response = new DmWhereUsedResponseDTO();
            response.setMessage(ex.getMessage());
        }
        return response;
    }
}
