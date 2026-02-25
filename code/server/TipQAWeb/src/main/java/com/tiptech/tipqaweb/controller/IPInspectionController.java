// LINT_TAG FA36D4CDF3820C88DFE4D8AC2CA5140E51A0B80062FB8008005758DE6FE84CF5
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.aspect.LoggableProcessScreen;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CriteriaUsageListRequestDTO;
import com.tiptech.tipqadatamodel.dto.CriteriaUsageListResponseDTO;
import com.tiptech.tipqadatamodel.dto.DeleteAssetsListRequestDTO;
import com.tiptech.tipqadatamodel.dto.FaiDTO;
import com.tiptech.tipqadatamodel.dto.GetDefaultCritRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetIpCommonCriteriaHistAuditTrailResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetIpCriteriaHistAuditTrailResponseDTO;
import com.tiptech.tipqadatamodel.dto.IpAssetUsageListResponseDTO;
import com.tiptech.tipqadatamodel.dto.IpAssetUsageListSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpFaiDetaillistRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpFaiReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpFirstPassYieldReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpGetDefaultCritResponseDTO;
import com.tiptech.tipqadatamodel.dto.IpMasterRelationQueryDTO;
import com.tiptech.tipqadatamodel.dto.IpMasterRelationQueryResultDTO;
import com.tiptech.tipqadatamodel.dto.IpNcHistoryRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpProcessToCommonCriteriaListRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpProcessToCommonCriteriaListResponseDTO;
import com.tiptech.tipqadatamodel.dto.IpProcessToCommonCriteriaRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpProcessToCommonCriteriaResponseDTO;
import com.tiptech.tipqadatamodel.dto.IpRecordDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpRecordRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpRecordResponseDTO;
import com.tiptech.tipqadatamodel.dto.IpReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpResultToolUsageHistRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpResultToolUsageHistResponseDTO;
import com.tiptech.tipqadatamodel.dto.IpSampLevelQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpSampLevelQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.IpSkipLotAuditTrailRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpSkipLotListRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpSpecificCriteriaRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpToolUsageDTO;
import com.tiptech.tipqadatamodel.dto.IpUpdateDefaultCritRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.AddCommonCriteriaRequestDTO;
import com.tiptech.tipqaservices.error.OptimisticLockException;
import org.hibernate.StaleObjectStateException;
import com.tiptech.tipqaservices.dto.AutoFillInspectionProcessCodeRequestDTO;
import com.tiptech.tipqaservices.dto.CriteriaDetailDropDownInfoResponseDTO;
import com.tiptech.tipqaservices.dto.DefaultListsForCriteriaRequestDTO;
import com.tiptech.tipqaservices.dto.DeleteInspectionRowRequestDTO;
import com.tiptech.tipqaservices.dto.FaiListDTO;
import com.tiptech.tipqaservices.dto.GProcessCodeByOperationRequestDTO;
import com.tiptech.tipqaservices.dto.GProcessCodeResponseDTO;
import com.tiptech.tipqaservices.dto.GetAQLListRequestDTO;
import com.tiptech.tipqaservices.dto.GetAQLListResponseDTO;
import com.tiptech.tipqaservices.dto.GetCustomDataCalcRunTimeDataRequestDTO;
import com.tiptech.tipqaservices.dto.GetCustomDataCalcRunTimeDataResponseDTO;
import com.tiptech.tipqaservices.dto.GetProcessCodesResponseDTO;
import com.tiptech.tipqaservices.dto.IPFaiRecordRequestDTO;
import com.tiptech.tipqaservices.dto.IPInspectDetailRequestDTO;
import com.tiptech.tipqaservices.dto.IPInspectionResponseDTO;
import com.tiptech.tipqaservices.dto.IPInspectionTraceHistListResponseDTO;
import com.tiptech.tipqaservices.dto.IPInspectionTraceHistRequestDTO;
import com.tiptech.tipqaservices.dto.IPInstructionsListRequestDTO;
import com.tiptech.tipqaservices.dto.IPInstructionsListResponseDTO;
import com.tiptech.tipqaservices.dto.IPOfflineInspectDetailRequestDTO;
import com.tiptech.tipqaservices.dto.IPOfflineInspectionListResponseDTO;
import com.tiptech.tipqaservices.dto.IPSetupResponseDTO;
import com.tiptech.tipqaservices.dto.IPWorkOrderSerialListRequestDTO;
import com.tiptech.tipqaservices.dto.InsertCommonCriteriaRequestDTO;
import com.tiptech.tipqaservices.dto.InsertCommonCriteriaResponseDTO;
import com.tiptech.tipqaservices.dto.InspectionMemoRequestDTO;
import com.tiptech.tipqaservices.dto.IpBlankCritRequestDTO;
import com.tiptech.tipqaservices.dto.IpCheckSkipLotRecordRequestDTO;
import com.tiptech.tipqaservices.dto.IpCommonCriteriaBaseRequestDTO;
import com.tiptech.tipqaservices.dto.IpCriteriaBaseRequestDTO;
import com.tiptech.tipqaservices.dto.IpCriteriaDetailDropDownInfoResponseDTO;
import com.tiptech.tipqaservices.dto.IpCriteriaListResponseDTO;
import com.tiptech.tipqaservices.dto.IpCriteriaReqToolListRequestDTO;
import com.tiptech.tipqaservices.dto.IpCriteriaReqToolListResponseDTO;
import com.tiptech.tipqaservices.dto.IpFaiDetaillistResponseDTO;
import com.tiptech.tipqaservices.dto.IpModifyKeyDataRequestDTO;
import com.tiptech.tipqaservices.dto.IpNcHistoryResponseDTO;
import com.tiptech.tipqaservices.dto.IpPwAdminResponseDTO;
import com.tiptech.tipqaservices.dto.IpRecordListResponseDTO;
import com.tiptech.tipqaservices.dto.IpRecordsByDpmSnRequestDTO;
import com.tiptech.tipqaservices.dto.IpReverseRequestDTO;
import com.tiptech.tipqaservices.dto.IpSampLevelSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.IpSampleLevelListResponseDTO;
import com.tiptech.tipqaservices.dto.IpSetupDTO;
import com.tiptech.tipqaservices.dto.IpSkipLotAuditTrailResponseDTO;
import com.tiptech.tipqaservices.dto.IpSkipLotListResponseDTO;
import com.tiptech.tipqaservices.dto.IpSkipLotSaveUpdateRequestResponseDTO;
import com.tiptech.tipqaservices.dto.IpSpecificCriteriaResponseDTO;
import com.tiptech.tipqaservices.dto.IpToolUsageSaveResponseDTO;
import com.tiptech.tipqaservices.dto.IpTraceableConfigurationSetupRequestDTO;
import com.tiptech.tipqaservices.dto.IpTraceableConfigurationSetupResponseDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.QIFUploadDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.SaveInspectionRowRequestDTO;
import com.tiptech.tipqaservices.dto.SaveIpCommonCriteriaRequestDTO;
import com.tiptech.tipqaservices.dto.SaveIpCriteriaRequestDTO;
import com.tiptech.tipqaservices.dto.SaveIpMaintenanceRequestDTO;
import com.tiptech.tipqaservices.dto.SaveIpNumCustDataCalcHistRequestDTO;
import com.tiptech.tipqaservices.dto.SaveIpNumCustDataCalcHistResponseDTO;
import com.tiptech.tipqaservices.dto.SaveMultipleIpSpecCritRequestDTO;
import com.tiptech.tipqaservices.dto.SerialMapDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.dto.UploadIpCriteriaResponseDTO;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.service.InspectionService;
import com.tiptech.tipqaservices.service.IpInspectionReportService;
import com.tiptech.tipqaservices.service.IpToolUsageService;
import com.tiptech.tipqaservices.service.ProcessCodeService;
import com.tiptech.tipqaservices.service.RecordLockingService;
import com.tiptech.tipqaservices.service.UserInfo;
import com.tiptech.tipqaservices.service.UserService;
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
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.ServletContext;
import jakarta.servlet.http.HttpServletRequest;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;

@RestController(value = "IPInspectionController")
public class IPInspectionController {

    final static Logger logger = LogManager.getLogger(IPInspectionController.class);

    @Autowired
    private InspectionService inspectionService;

    @Autowired
    private IpToolUsageService ipToolUsageService;

    @Autowired
    private RecordLockingService recordLockingService;

    @Autowired
    private ProcessCodeService processCodeService;

    @Autowired
    private PushNotificationService pushNotificationService;

    @Autowired
    private ServletContext context;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private UserService userService;

    @Autowired
    private IpInspectionReportService ipInspectionReportService;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "ip/ipSetup", method = RequestMethod.PUT)
    public IpSetupDTO getIpSetup() {
        IpSetupDTO response = null;
        //this end-point is not being called from front-end
        try {
            response = inspectionService.getIpSetup();
        } catch (Throwable th) {
            logger.error("Exception Occured : " + th.getMessage(), th);
            response = new IpSetupDTO();
            response.setMessage(th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @LoggableProcessScreen
    @RequestMapping(value = "ip/inspectDetail", method = RequestMethod.PUT)
    public IPInspectionResponseDTO getIPInspectDetail(@RequestBody IPInspectDetailRequestDTO req) {
        IPInspectionResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4", "IPfrmIpRecord121", "RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req == null) {
                    throw new IllegalStateException("IPInspectDetailRequestDTO is missing");
                }
                response = inspectionService.getIPInspectDetail(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable th) {
            System.out.println(req.toString());
            logger.error("Exception Occured : " + th.getMessage(), th);
            String message = th.getMessage();
            if (StringUtils.isEmpty(message)) {
                message = th.getClass().getName();
            }
            response = new IPInspectionResponseDTO();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ip/loadAttachments", method = RequestMethod.PUT)
    public IPInspectionResponseDTO loadAttachments(@RequestBody IPInspectionResponseDTO req) {
        IPInspectionResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4", "IPfrmIpRecord121", "RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req == null) {
                    throw new IllegalStateException("IPInspectionResponseDTO is missing");
                }
                response = inspectionService.loadAttachmentsForInspection(req);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable th) {
            logger.error("Exception loading attachments: " + th.getMessage(), th);
            response = new IPInspectionResponseDTO();
            response.setMessage(th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ip/setup", method = RequestMethod.PUT)
    public IPSetupResponseDTO getIPSetup(/* @RequestBody IPSetupRequestDTO req */) {
        IPSetupResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpCharacteristicManagement4","IPfrmIpCommCrit121", "IPfrmIpCriteria121", "SFEfrmIpFirstReceipt827", "IPfrmIpInspect4", "IPfrmIpDefaultCriteria121",
        "IPfrmIPCurrAutoLevel121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
//            if (req != null && req.validate()) {
                response = inspectionService.getIPSetup();
//            }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable th) {
//            System.out.println(req.toString());
            logger.error("Exception Occured : " + th.getMessage(), th);
            response = new IPSetupResponseDTO();
            response.setMessage(th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ip/findFaiRecord", method = RequestMethod.PUT)
    public IpFaiDetaillistResponseDTO findFaiIpRecord(@RequestBody IPFaiRecordRequestDTO req) {
        IpFaiDetaillistResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = inspectionService.findFaiIpRecord(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable th) {
            System.out.println(req.toString());
            logger.error("Exception Occured : " + th.getMessage(), th);
            response = new IpFaiDetaillistResponseDTO();
            response.setMessage(th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ip/woSerialList", method = RequestMethod.PUT)
    public SerialMapDTO getWorkOrderSerialList(@RequestBody IPWorkOrderSerialListRequestDTO req) {
        SerialMapDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4", "IPfrmIpRecord121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = inspectionService.getWorkOrderSerialList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable th) {
            System.out.println(req.toString());
            logger.error(th.getMessage(), th);
            response = new SerialMapDTO();
            response.setMessage(th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;

    }

    @RequestMapping(value = "/IPInspection/memotext", method = RequestMethod.PUT)
    public MemoResponseDTO ipInspectionMemoText(@RequestBody InspectionMemoRequestDTO req) {
        MemoResponseDTO memoResponseDTO = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    memoResponseDTO = inspectionService.getMemoText(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable th) {
            System.out.println(req.toString());
            logger.error(th.getMessage(), th);
            memoResponseDTO = new MemoResponseDTO();
            memoResponseDTO.setMessage(th.getMessage());
            memoResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return memoResponseDTO;
    }

    @RequestMapping(value = "/IPInspection/instructionslist", method = RequestMethod.PUT)
    public IPInstructionsListResponseDTO ipInspectionInstructionsList(@RequestBody IPInstructionsListRequestDTO req) {
        IPInstructionsListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4", "RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = inspectionService.getMemoTextlist(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            response = new IPInstructionsListResponseDTO();
            response.setMessage(th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/IPInspection/delete", method = RequestMethod.PUT)
    public DeleteInspectionRowRequestDTO ipInspectionDelete(@RequestBody DeleteInspectionRowRequestDTO req) {
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    inspectionService.deleteInspectionRow(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable th) {
            System.out.println(req.toString());
            logger.error(th.getMessage(), th);
            req.setMessage(th.getMessage());
            req.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return req;
    }

    @RequestMapping(value = "ip/create", method = RequestMethod.PUT)
    public IPInspectionResponseDTO createIpRecord(@RequestBody IPInspectionResponseDTO req) {
        IPInspectionResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4", "IPfrmIpRecord121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = inspectionService.createIpRecord(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable th) {
            th.printStackTrace();
            response = new IPInspectionResponseDTO();
            logger.error("Service failed due to unexpected exception: " + th.getMessage(), th);
            th.printStackTrace();
            response.setMessage(th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ip/update", method = RequestMethod.PUT)
    public IPInspectionResponseDTO updateIpRecord(@RequestBody IPInspectionResponseDTO req) {
        IPInspectionResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4", "IPfrmIpRecord121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = inspectionService.updateIpRecord(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (OptimisticLockException oe) {
            // Issue 2407204: Optimistic lock conflict - friendly message for all tabs using ip/update
            response = new IPInspectionResponseDTO();
            logger.warn("Optimistic lock conflict for IP {}: {}", req != null && req.getIpRec() != null ? req.getIpRec().getIpsn() : "unknown", oe.getMessage());
            response.setMessage(oe.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        } catch (Throwable th) {
            response = new IPInspectionResponseDTO();
            logger.error("Service failed due to unexpected exception: " + th.getMessage(), th);
            th.printStackTrace();
            response.setMessage(th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/IPInspection/save", method = RequestMethod.PUT)
    public SaveInspectionRowRequestDTO ipInspectionSave(@RequestBody SaveInspectionRowRequestDTO req) {
        SaveInspectionRowRequestDTO response;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = inspectionService.saveInspectionRow(req, false);
                } else {
                    throw new Exception("ipInspectionSave has no request parameters.");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (OptimisticLockException oe) {
            // Issue 2407204: Optimistic lock conflict - version mismatch detected by service layer
            logger.warn("Optimistic lock conflict for IP {}: {}", req != null ? req.getIpsn() : "unknown", oe.getMessage());
            response = new SaveInspectionRowRequestDTO();
            response.setMessage(oe.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        } catch (StaleObjectStateException se) {
            // Issue 2407204: Hibernate stale object - version mismatch detected at DB level (fallback)
            logger.warn("Hibernate stale object state for IP {}: {}", req != null ? req.getIpsn() : "unknown", se.getMessage());
            response = new SaveInspectionRowRequestDTO();
            response.setMessage("This IP record was modified by another user while you were editing. Please refresh and try again.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        } catch (Throwable th) {
            response = new SaveInspectionRowRequestDTO();
            // Issue 2407204: Check if this is a Spring-wrapped Hibernate optimistic lock failure.
            // Spring translates StaleObjectStateException into HibernateOptimisticLockingFailureException,
            // so we traverse the cause chain to detect the original exception.
            Throwable cause = th;
            boolean isOptimisticLock = false;
            while (cause != null) {
                if (cause instanceof StaleObjectStateException) {
                    isOptimisticLock = true;
                    break;
                }
                String causeMsg = cause.getMessage();
                if (causeMsg != null && causeMsg.contains("Row was updated or deleted by another transaction")) {
                    isOptimisticLock = true;
                    break;
                }
                cause = cause.getCause();
            }
            if (isOptimisticLock) {
                logger.warn("Optimistic lock conflict (Spring-wrapped) for IP {}", req != null ? req.getIpsn() : "unknown");
                response.setMessage("This IP record was modified by another user while you were editing. Please refresh and try again.");
            } else {
                logger.error("Service failed due to unexpected exception: " + th.getMessage(), th);
                th.printStackTrace();
                response.setMessage(th.getMessage());
            }
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/IPInspection/deleteIpRecord", method = RequestMethod.PUT)
    public BaseDTO deleteIpRecord(@RequestBody IpRecordDeleteRequestDTO req) throws Exception {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4", "IPfrmIpRecord121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    RecordLockingResponseDTO lockRes = recordLockingService.lockRecord(req.getIpsn(), "IP", userInfo.getLoginId(), req.getBusinessUnit(), false);
                    if (lockRes.isSuccess()) {
                        pushNotificationService.publish("IP" + req.getIpsn() + req.getBusinessUnit(), lockRes.getLockStatus());
                    } else {
                        response = new BaseDTO();
                        response.setMessage("UNABLE_TO_GET_LOCK");
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                        return response;
                    }

                    response = inspectionService.deleteIpRecord(req);

                    lockRes = recordLockingService.unLockRecord(req.getIpsn(), "IP", userInfo.getLoginId(), req.getBusinessUnit());
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/IPInspection/cleanup", method = RequestMethod.PUT)
    public SaveInspectionRowRequestDTO ipInspectionCleanup(@RequestBody SaveInspectionRowRequestDTO req, HttpServletRequest request) {
        //logger.debug("ipInspectionCleanup");
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                //logger.debug("try logout");
                UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
                userLoginRequestDTO.setLoginId(req.getLoginId());
                userLoginRequestDTO.setBusinessUnit(req.getBusinessUnit());
                userService.logout(userLoginRequestDTO, request.getRemoteHost(), context.getRealPath(""), EnumTypes.APPLICATION_ID.SFS.toString(), false, request.getSession().getId());
            }
        } catch (Throwable th) {
            //System.out.println(req.toString());
            logger.error(th.getMessage(), th);
            th.printStackTrace();
            req.setMessage(th.getMessage());
            req.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        try {
            if (req != null && req.validate()) {
                //logger.debug("try saveInspectionRow");
                inspectionService.saveInspectionRow(req, false);
            }
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            th.printStackTrace();
            req.setMessage(th.getMessage());
            req.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return req;
    }

    @RequestMapping(value = "ip/unlockLogout", method = RequestMethod.PUT)
    public @ResponseBody
    RecordLockingResponseDTO unlockLogout(@RequestBody SaveInspectionRowRequestDTO aRequest, HttpServletRequest request) {
        RecordLockingResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4"};
        if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
            try {
                if (aRequest != null && aRequest.validate()) {
                    UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
                    userLoginRequestDTO.setLoginId(userInfo.getLoginId());
                    userLoginRequestDTO.setBusinessUnit(userInfo.getBusinessUnit());
                    userService.logout(userLoginRequestDTO, request.getRemoteHost(), context.getRealPath(""), EnumTypes.APPLICATION_ID.SQM.toString(), false, request.getSession().getId());
                }
            } catch (Exception e) {
                logger.error(e.getMessage(), e);
                response = new RecordLockingResponseDTO();
                response.setMessage(e.getMessage());
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
            try {
                if (aRequest != null && aRequest.validate()) {
                    //logger.debug("Lock has been removed succesfully on closing the Browser.");
                    //return recordLockingService.unLockRecord(aRequest.getIpsn(), "IP", aRequest.getLoginId(), aRequest.getBusinessUnit());
                    response = recordLockingService.unLockRecord(aRequest.getIpsn(), "IP", userInfo.getLoginId(), aRequest.getBusinessUnit());
                }
            } catch (Exception th) {
                logger.error(th.getMessage(), th);
                //RecordLockingResponseDTO response = new RecordLockingResponseDTO();
                response = new RecordLockingResponseDTO();
                response.setMessage(th.getMessage());
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
        }else{
            throw new IllegalStateException("Unauthorized Access");
        }
        return response;
    }

    @RequestMapping(value = "Inspection/Unlock", method = RequestMethod.PUT)
    public @ResponseBody
    RecordLockingResponseDTO unlockInspection(@RequestBody SaveInspectionRowRequestDTO aRequest) {
        RecordLockingResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    //logger.debug("Lock has been removed succesfully on closing the Browser.");
                    //return recordLockingService.unLockRecord(aRequest.getIpsn(), "IP", aRequest.getLoginId(), aRequest.getBusinessUnit());
                    response = recordLockingService.unLockRecord(aRequest.getIpsn(), "IP", userInfo.getLoginId(), aRequest.getBusinessUnit());
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception th) {
            logger.error(th.getMessage(), th);
            //RecordLockingResponseDTO response = new RecordLockingResponseDTO();
            response = new RecordLockingResponseDTO();
            response.setMessage(th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ipInspection/addCommonCriteria", method = RequestMethod.PUT)
    public InsertCommonCriteriaResponseDTO addCommonCriteria( @RequestBody AddCommonCriteriaRequestDTO req ) {
        InsertCommonCriteriaResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = inspectionService.addCommonCriteria(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            response = new InsertCommonCriteriaResponseDTO();
            response.setMessage(th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/IPInspection/insertcommoncriteria", method = RequestMethod.PUT)
    public InsertCommonCriteriaResponseDTO ipInspectionInsertCommonCriteria(@RequestBody InsertCommonCriteriaRequestDTO req) {
        InsertCommonCriteriaResponseDTO resp = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    resp = inspectionService.insertCommonCriteria(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            resp = new InsertCommonCriteriaResponseDTO();
            resp.setMessage(th.getMessage());
            resp.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return resp;
    }

    @RequestMapping(value = "/IPInspection/saveTool", method = RequestMethod.PUT)
    public IpToolUsageSaveResponseDTO ipSaveTool(@RequestBody IpToolUsageDTO req) {
        IpToolUsageSaveResponseDTO resp = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    resp = ipToolUsageService.saveTool(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            resp = new IpToolUsageSaveResponseDTO();
            resp.setMessage(th.getMessage());
            resp.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return resp;
    }

    @RequestMapping(value = "/IPInspection/saveToolList", method = RequestMethod.PUT)
    public IpAssetUsageListResponseDTO ipSaveToolList(@RequestBody IpAssetUsageListSaveRequestDTO req) {
        IpAssetUsageListResponseDTO resp = null;
        //this end-point is being called from a generic component crit-asset-usage-entry
        try {
            if (req != null) {
                resp = ipToolUsageService.saveAssetList(req);
            }
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            resp = new IpAssetUsageListResponseDTO();
            resp.setMessage(th.getMessage());
            resp.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return resp;
    }

    @RequestMapping(value = "/IPInspection/deleteTool", method = RequestMethod.PUT)
    public BaseDTO ipDeleteTool(@RequestBody IpToolUsageDTO req) {
        BaseDTO resp = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    ipToolUsageService.deleteTool(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            resp = new BaseDTO();
            resp.setMessage(th.getMessage());
            resp.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return resp;
    }

    @RequestMapping(value = "/IPInspection/deleteToolList", method = RequestMethod.PUT)
    public BaseDTO ipDeleteToolList(@RequestBody DeleteAssetsListRequestDTO req) {
        BaseDTO resp = new BaseDTO();
        //this end-point is being called from a generic component crit-asset-usage-entry
        try {
            if (req != null) {
                ipToolUsageService.deleteToolList(req);
            }
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            resp.setMessage(th.getMessage());
            resp.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return resp;
    }

    @RequestMapping(value = "ip/assetsRecordedHistList", method = RequestMethod.PUT)
    public IpResultToolUsageHistResponseDTO getIpAssteRecordedHistList(@RequestBody IpResultToolUsageHistRequestDTO req) {
        IpResultToolUsageHistResponseDTO response = null;
        //this end-point is being called from a generic component crit-asset-usage-entry
        try {
            if(req != null) {
                response = ipToolUsageService.getGtAssteRecordedHistList(req);
            }
        } catch (Throwable e) {
            response = new IpResultToolUsageHistResponseDTO();
            logger.error(e.getMessage(), e);
            String message = org.apache.commons.lang3.StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ip/pwAdmin", method = RequestMethod.PUT)
    public @ResponseBody
    IpPwAdminResponseDTO getPwAdmin() {
        IpPwAdminResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmGMotd326", "IPfrmIpCriteria121", "SFEfrmIpFirstReceipt827", "IPfrmIpFirstReceipt121", "IPfrmIpInspect4", "IPfrmIPCurrAutoLevel121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = inspectionService.getPwAdmin();
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new IpPwAdminResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/IPInspection/getIpFaiDetailList", method = RequestMethod.PUT)
    public IpFaiDetaillistResponseDTO getIpFaiDetailList(@RequestBody IpFaiDetaillistRequestDTO req) {
        IpFaiDetaillistResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = inspectionService.getIpFaiDetailList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new IpFaiDetaillistResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/IPInspection/getIpNcHistory", method = RequestMethod.PUT)
    public IpNcHistoryResponseDTO getIpNcHistory(@RequestBody IpNcHistoryRequestDTO req) {
        IpNcHistoryResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = inspectionService.getIpNcHistory(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new IpNcHistoryResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/ip/getAutoFillingInspectionProcessCodes", method = RequestMethod.PUT)
    public GetProcessCodesResponseDTO getAutoFillingInspectionProcessCodes(@RequestBody AutoFillInspectionProcessCodeRequestDTO request){
        GetProcessCodesResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4", "IPfrmIpRecord121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = inspectionService.getAutoFillingInspectionProcessCodes(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GetProcessCodesResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/ipMaintenance/getIpSpecificCrit", method = RequestMethod.PUT)
    public IpSpecificCriteriaResponseDTO getIpSpecificCriteriaQueryResult(@RequestBody IpSpecificCriteriaRequestDTO request){
        IpSpecificCriteriaResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpCriteria121", "RIfrmRICriteria70", "SFEfrmSfeWorkInstructions822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = inspectionService.getIpSpecificCriteriaQueryResult(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new IpSpecificCriteriaResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/ipMaintenance/getSpecCritDetailDropDownInfo", method = RequestMethod.PUT)
    public IpCriteriaDetailDropDownInfoResponseDTO getSpecCritDetailDropDownInfo(@RequestBody DefaultListsForCriteriaRequestDTO request){
        IpCriteriaDetailDropDownInfoResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpCharacteristicManagement4", "GTfrmGtCommCrit477", "GTfrmGtDfltCrit477", "IPfrmIpCommCrit121", "GTfrmGtCalCrit477", "IPfrmIpSetup478", "RIfrmRICriteria70", "IPfrmIpCriteria121","SFEfrmSfeWorkInstructions822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = inspectionService.getSpecCritDetailDropDownInfo(request.getAppliesToModule());
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new IpCriteriaDetailDropDownInfoResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "fai/queryFai", method = RequestMethod.PUT)
    public FaiListDTO queryFai ( @RequestBody FaiDTO req ) {
        FaiListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmIpFirstReceipt827", "IPfrmIpFirstReceipt121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = inspectionService.queryFai(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FaiListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "fai/saveFirstReceipt", method = RequestMethod.PUT)
    public FaiDTO saveFirstReceipt( @RequestBody FaiDTO req ) {
        FaiDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmIpFirstReceipt827", "IPfrmIpFirstReceipt121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = inspectionService.saveFirstReceipt(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FaiDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "fai/deleteFirstReceipt", method = RequestMethod.PUT)
    public FaiDTO deleteFirstReceipt( @RequestBody FaiDTO req ) {
        FaiDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmIpFirstReceipt827", "IPfrmIpFirstReceipt121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = inspectionService.deleteFirstReceipt(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FaiDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/getAqlSampleList", method = RequestMethod.PUT)
    public GetAQLListResponseDTO getAqlSampleList( @RequestBody GetAQLListRequestDTO req ) {
        GetAQLListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpCharacteristicManagement4", "GTfrmGtCommCrit477", "IPfrmIpCommCrit121", "GTfrmGtDfltCrit477", "GTfrmGtCalCrit477", "IPfrmIpCriteria121", "IPfrmIpDefaultCriteria121",
                "IPfrmIpSetup478", "RIfrmRICommCrit70", "RIfrmRiDefaultCriteria70","RIfrmRiSetup480", "RIfrmRICriteria70", "SFEfrmSfeWorkInstructions822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = inspectionService.getAqlSampleList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GetAQLListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ipMaintenance/saveIpCriteria", method = RequestMethod.PUT)
    public SaveIpCriteriaRequestDTO saveIpCriteriaForMaintenanceScreen(@RequestBody SaveIpCriteriaRequestDTO request) throws Throwable {
        SaveIpCriteriaRequestDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpCriteria121", "SFEfrmSfeWorkInstructions822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = inspectionService.saveIpCriteriaForMaintenanceScreen(request, false);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SaveIpCriteriaRequestDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ipMaintenance/createMultipleIpCriteriaFromCopyWiz", method = RequestMethod.PUT)
    public SaveMultipleIpSpecCritRequestDTO createMultipleIpCriteriaFromCopyWiz(@RequestBody SaveMultipleIpSpecCritRequestDTO request){
        SaveMultipleIpSpecCritRequestDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpCriteria121", "SFEfrmSfeWorkInstructions822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = inspectionService.saveMultipleIpSpecCritViaCopyWiz(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SaveMultipleIpSpecCritRequestDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ipMaintenance/validateIpSpecCritList", method = RequestMethod.PUT)
    public SaveMultipleIpSpecCritRequestDTO validateIpSpecCritList(@RequestBody SaveMultipleIpSpecCritRequestDTO request){
        SaveMultipleIpSpecCritRequestDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpCriteria121", "SFEfrmSfeWorkInstructions822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = inspectionService.validateIpSpecCritList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SaveMultipleIpSpecCritRequestDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }


    @RequestMapping(value = "ipMaintenance/getIpCriteriaUsageList", method = RequestMethod.PUT)
    public CriteriaUsageListResponseDTO getIpCriteriaUsageList(@RequestBody CriteriaUsageListRequestDTO request){
        CriteriaUsageListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpCriteria121", "SFEfrmSfeWorkInstructions822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = inspectionService.getIpCriteriaUsage(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new CriteriaUsageListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }


    @RequestMapping(value = "ipMaintenance/getIpCriteriaHistory", method = RequestMethod.PUT)
    public GetIpCriteriaHistAuditTrailResponseDTO getIpCriteriaHistory(@RequestBody IpCriteriaBaseRequestDTO request){
        GetIpCriteriaHistAuditTrailResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpCriteria121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = inspectionService.getIpCriteriaHistory(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GetIpCriteriaHistAuditTrailResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ipMaintenance/getIpCommonCriteriaHistory", method = RequestMethod.PUT)
    public GetIpCommonCriteriaHistAuditTrailResponseDTO getIpCommonCriteriaHistory(@RequestBody IpCommonCriteriaBaseRequestDTO request){
        GetIpCommonCriteriaHistAuditTrailResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtCommCrit477", "IPfrmIpCommCrit121", "IPfrmIpCommCrit121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = inspectionService.getIpCommonCriteriaHistory(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GetIpCommonCriteriaHistAuditTrailResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ipMaintenance/saveIpCommonCriteria", method = RequestMethod.PUT)
    public SaveIpCommonCriteriaRequestDTO saveIpCommonCriteriaForMaintenanceScreen(@RequestBody SaveIpCommonCriteriaRequestDTO request)throws Throwable{
        SaveIpCommonCriteriaRequestDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpCommCrit121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = inspectionService.saveIpCommonCriteriaForMaintenanceScreen(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SaveIpCommonCriteriaRequestDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ipMaintenance/deleteIpCriteria", method = RequestMethod.PUT)
    public BaseDTO deleteIpCriteria(@RequestBody IpCriteriaBaseRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpCriteria121", "SFEfrmSfeWorkInstructions822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    inspectionService.deleteIpCriteria(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ipMaintenance/deleteIpCommonCriteria", method = RequestMethod.PUT)
    public BaseDTO deleteIpCommonCriteria(@RequestBody IpCommonCriteriaBaseRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpCommCrit121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = inspectionService.deleteIpCommonCriteria(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    @RequestMapping(value = "getIpProcessToCommonCriteriaList", method = RequestMethod.PUT)
    public IpProcessToCommonCriteriaListResponseDTO getIpProcessToCommonCriteriaList(@RequestBody IpProcessToCommonCriteriaRequestDTO request){
        IpProcessToCommonCriteriaListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpProcessToCrit121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = processCodeService.getIpProcessToCommonCriteriaList(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new IpProcessToCommonCriteriaListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "getIpProcessToCommonCriteria", method = RequestMethod.PUT)
    public IpProcessToCommonCriteriaResponseDTO getIpProcessToCommonCriteria(@RequestBody IpProcessToCommonCriteriaRequestDTO request){
        IpProcessToCommonCriteriaResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpProcessToCrit121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = processCodeService.getIpProcessToCommonCriteria(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new IpProcessToCommonCriteriaResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "createOrUpdateIpProcessToCommonCriteria", method = RequestMethod.PUT)
    public BaseDTO createOrUpdateIpProcessToCommonCriteria(@RequestBody IpProcessToCommonCriteriaRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpProcessToCrit121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = processCodeService.createOrUpdateIpProcessToCommonCriteria(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "insertMultipleIpProcessToCommonCriteria", method = RequestMethod.PUT)
    public BaseDTO insertMultipleIpProcessToCommonCriteria(@RequestBody IpProcessToCommonCriteriaListRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpProcessToCrit121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = processCodeService.createOrUpdateMultipleIpProcessToCommonCriteria(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "deleteIpProcessToCommonCriteria", method = RequestMethod.PUT)
    public BaseDTO deleteIpProcessToCommonCriteria(@RequestBody IpProcessToCommonCriteriaRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpProcessToCrit121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = processCodeService.deleteIpProcessToCommonCriteria(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/ip/getDefaultCriteria", method = RequestMethod.PUT)
    public @ResponseBody IpGetDefaultCritResponseDTO getDefaultCriteria(@RequestBody GetDefaultCritRequestDTO aRequest) {
        IpGetDefaultCritResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpCharacteristicManagement4", "IPfrmIpDefaultCriteria121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = inspectionService.getDefaultCriteria(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new IpGetDefaultCritResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/ip/getCommonCritDetailDropDownInfo", method = RequestMethod.PUT)
    public @ResponseBody CriteriaDetailDropDownInfoResponseDTO getRiCritDetailDropDownInfo(){
        CriteriaDetailDropDownInfoResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtCalCrit477", "IPfrmIpDefaultCriteria121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = inspectionService.getIpCritDetailDropDownInfo();
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new CriteriaDetailDropDownInfoResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/ip/updateIpDefaultCriteria", method = RequestMethod.PUT)
    public @ResponseBody IpGetDefaultCritResponseDTO updateRiDefaultCriteria(@RequestBody IpUpdateDefaultCritRequestDTO aRequest) {
        IpGetDefaultCritResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpDefaultCriteria121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = inspectionService.updateDefaultCriteria(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new IpGetDefaultCritResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/ip/reverseInspectionRecord", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO reverseInspectionRecord(@RequestBody IpReverseRequestDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4", "IPfrmIpRecord121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                RecordLockingResponseDTO lockRes = recordLockingService.lockRecord(req.getIpsn(), "IP", userInfo.getLoginId(), req.getBusinessUnit(), false);
                if (lockRes.isSuccess()) {
                    pushNotificationService.publish("IP" + req.getIpsn() + req.getBusinessUnit(), lockRes.getLockStatus());
                } else {
                    response = new BaseDTO();
                    response.setMessage("UNABLE_TO_GET_LOCK");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return response;
                }

                response = inspectionService.reverseInspectionRecord(req);

                lockRes = recordLockingService.unLockRecord(req.getIpsn(), "IP", userInfo.getLoginId(), req.getBusinessUnit());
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

    @RequestMapping(value = "/ip/ipMaintenanceSave", method = RequestMethod.PUT)
    public IPInspectionResponseDTO ipMaintenanceSave(@RequestBody SaveIpMaintenanceRequestDTO req) {
        IPInspectionResponseDTO response;
        //this end-point i snot being called from the front-end
        try {
            if (req != null && req.validate()) {
                response = inspectionService.ipMaintenanceSave(req);
            } else {
                throw new Exception( "ipMaintenanceSave has no request parameters." );
            }
        } catch (Throwable th) {
            logger.error("Service failed due to unexpected exception: " + th.getMessage(), th);
            th.printStackTrace();
            response = new IPInspectionResponseDTO();
            response.setMessage(th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "sn/getIpRecordsByDpmSn", method = RequestMethod.PUT)
    public IpRecordListResponseDTO getInspectionRecordsByDpmSn(@RequestBody IpRecordsByDpmSnRequestDTO req) {
        IpRecordListResponseDTO response;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmViewDPMResults5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = inspectionService.getIpRecordsList(req);
                } else {
                    throw new Exception("ipMaintenanceSave has no request parameters.");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable th) {
            logger.error("Service failed due to unexpected exception: " + th.getMessage(), th);
            th.printStackTrace();
            response = new IpRecordListResponseDTO();
            response.setMessage(th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ip/getIpTraceableConfigurationSetup", method = RequestMethod.PUT)
    public IpTraceableConfigurationSetupResponseDTO getIpTraceableConfigurationSetup(@RequestBody IpTraceableConfigurationSetupRequestDTO request) {
        IpTraceableConfigurationSetupResponseDTO response;
        //this end-point is not being called from front-end
        try {
            if (request != null && request.validate()) {
                response = inspectionService.getIpTraceableConfigurationSetup(request);
            }  else {
                response = new IpTraceableConfigurationSetupResponseDTO();
                response.setMessage("Missing/Null parameters");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new IpTraceableConfigurationSetupResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ip/getTraceHistoryList", method = RequestMethod.PUT)
    public IPInspectionTraceHistListResponseDTO getTraceHistoryList(@RequestBody IPInspectionTraceHistRequestDTO request){
        IPInspectionTraceHistListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = inspectionService.getTraceHistoryList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e){
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new IPInspectionTraceHistListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ip/uploadIpCriteria", method = RequestMethod.PUT)
    public UploadIpCriteriaResponseDTO uploadIpCriteria (@RequestBody QIFUploadDTO request){
        UploadIpCriteriaResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpCriteria121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = inspectionService.uploadIpCriteria(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable th) {
            logger.error("Service failed due to unexpected exception: " + th.getMessage(), th);
            response = new UploadIpCriteriaResponseDTO();
            response.setMessage(th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ip/uploadIpInspection", method = RequestMethod.PUT)
    public QIFUploadDTO uploadIpInspection (@RequestBody QIFUploadDTO request){
        QIFUploadDTO response = null;
        //this end-point is not being called from front-end
        try {
            response = inspectionService.uploadIpInspection(request);
        } catch (Throwable th) {
            logger.error("Service failed due to unexpected exception: " + th.getMessage(), th);
            response = new QIFUploadDTO();
            response.setMessage(th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ip/getIpCriteriaReqToolList", method = RequestMethod.PUT)
    public IpCriteriaReqToolListResponseDTO getIpCriteriaReqToolList(@RequestBody IpCriteriaReqToolListRequestDTO request){
        IpCriteriaReqToolListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpCommCrit121", "IPfrmIpCriteria121", "SFEfrmSfeWorkInstructions822"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = inspectionService.getIpCriteriaReqToolList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e){
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new IpCriteriaReqToolListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ip/uploadIpCriteriaResults", method = RequestMethod.PUT)
    public SaveInspectionRowRequestDTO uploadIpCriteriaResults (@RequestBody QIFUploadDTO request){
        SaveInspectionRowRequestDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = inspectionService.uploadIpCriteriaResults(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable th) {
            logger.error("Service failed due to unexpected exception: " + th.getMessage(), th);
            response = new SaveInspectionRowRequestDTO();
            response.setMessage(th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ip/getCustomDataCalcRunTimeData", method = RequestMethod.PUT)
    public GetCustomDataCalcRunTimeDataResponseDTO getCustomDataCalcRunTimeData(@RequestBody GetCustomDataCalcRunTimeDataRequestDTO request) {
        GetCustomDataCalcRunTimeDataResponseDTO response = new GetCustomDataCalcRunTimeDataResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4", "SFEfrmSfeProcess822"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = inspectionService.getCustomDataCalcRunTimeData(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Throwable e) {
            logger.error("Service failed due to unexpected exception: " + e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ip/saveIpNumCustomDataCalcHist", method = RequestMethod.PUT)
    public SaveIpNumCustDataCalcHistResponseDTO saveIpNumCustDataCalcHist(@RequestBody SaveIpNumCustDataCalcHistRequestDTO request) {
        SaveIpNumCustDataCalcHistResponseDTO response = new SaveIpNumCustDataCalcHistResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = inspectionService.saveIpNumCustDataCalcHist(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Throwable e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ip/modifyKeyData", method = RequestMethod.PUT)
    public SuccessDTO ipModifyKeyData(@RequestBody IpModifyKeyDataRequestDTO request) {
        SuccessDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = inspectionService.ipModifyKeyData(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Throwable e) {
            logger.error(e.getMessage(), e);
            response = new SuccessDTO();
            String message = e.getMessage();
            if ( StringUtils.isEmpty(message)) {
                message = e.getClass().getName();
            }
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ip/offlineInspectDetailList", method = RequestMethod.PUT)
    public IPOfflineInspectionListResponseDTO getIPOfflineInspectDetailList(@RequestBody IPOfflineInspectDetailRequestDTO req) {
        IPOfflineInspectionListResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                response = inspectionService.getIpOfflineInspectDetailList(req);
            }
        } catch (Throwable th) {
            System.out.println(req.toString());
            logger.error("Exception Occured : " + th.getMessage(), th);
            response = new IPOfflineInspectionListResponseDTO();
            response.setMessage(th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/ip/generateReport", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadReport(@RequestBody IpReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    ReportResponseDTO attachment = ipInspectionReportService.generateIpReportFormUI(req);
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
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error("Exception Occurred : " + e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ip/getIpSkipLotList", method = RequestMethod.PUT)
    public IpSkipLotListResponseDTO getIpSkipLotList(@RequestBody IpSkipLotListRequestDTO request) {
        IpSkipLotListResponseDTO response = new IpSkipLotListResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpSkipLot121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = inspectionService.getIpSkipLotList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable th) {
            System.out.println(request.toString());
            logger.error("Exception Occured : " + th.getMessage(), th);
            response.setMessage(th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ip/saveOrUpdateIpSkipLot", method = RequestMethod.PUT)
    public IpSkipLotSaveUpdateRequestResponseDTO saveOrUpdateIpSkipLot(@RequestBody IpSkipLotSaveUpdateRequestResponseDTO request) {
        IpSkipLotSaveUpdateRequestResponseDTO response = new IpSkipLotSaveUpdateRequestResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpSkipLot121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = inspectionService.saveOrUpdateIpSkipLot(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable th) {
            System.out.println(request.toString());
            logger.error("Exception Occured : " + th.getMessage(), th);
            response.setMessage(th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ip/ipCheckSkipLotRecord", method = RequestMethod.PUT)
    public IpSkipLotSaveUpdateRequestResponseDTO ipCheckSkipLotRecord(@RequestBody IpCheckSkipLotRecordRequestDTO request) {
        IpSkipLotSaveUpdateRequestResponseDTO response = new IpSkipLotSaveUpdateRequestResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = inspectionService.ipCheckSkipLotRecord(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable th) {
            System.out.println(request.toString());
            logger.error("Exception Occured : " + th.getMessage(), th);
            response.setMessage(th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ip/getIpSkipLotAuditTrail", method = RequestMethod.PUT)
    public IpSkipLotAuditTrailResponseDTO getIpSkipLotAuditTrail(@RequestBody IpSkipLotAuditTrailRequestDTO request) {
        IpSkipLotAuditTrailResponseDTO response = new IpSkipLotAuditTrailResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpSkipLot121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = inspectionService.getIpSkipLotAuditTrail(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            System.out.println(request.toString());
            logger.error("Exception Occured : " + e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ip/modifyBlankIpCrit", method = RequestMethod.PUT)
    public IpCriteriaListResponseDTO modifyBlankIpCriteria(@RequestBody IpBlankCritRequestDTO req) {
        IpCriteriaListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = inspectionService.modifyBlankIpCriteria(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
		} catch (Exception e) {
		            System.out.println(req.toString());
		            logger.error(e.getMessage(), e);
		            response = new IpCriteriaListResponseDTO();
		            response.setMessage(e.getMessage());
		            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
	}

    @RequestMapping(value = "ip/getFaiReport", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> getFaiReport(@RequestBody IpFaiReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpFirstArticleRpt1092"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                ReportResponseDTO attachment = inspectionService.getFaiReport(req);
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
            String message = StringUtils.isNotBlank(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            HttpHeaders headers = new HttpHeaders();
            headers.add("Warning", message);
            headers.add("Access-Control-Expose-Headers", "Warning");
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
		}
        return response;
    }

    @RequestMapping(value = "ip/getFirstPassYieldReport", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> getFirstPassYieldReport(@RequestBody IpFirstPassYieldReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpFirstPassYieldRpt1092"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                ReportResponseDTO attachment = inspectionService.getFirstPassYieldReport(req);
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
            String message = StringUtils.isNotBlank(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            HttpHeaders headers = new HttpHeaders();
            headers.add("Warning", message);
            headers.add("Access-Control-Expose-Headers", "Warning");
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
        }
        return response;
    }


    @RequestMapping(value = "ip/ipMasterRelationQuery", method = RequestMethod.PUT)
    public IpMasterRelationQueryResultDTO getIpMasterRelation(@RequestBody IpMasterRelationQueryDTO request) {
        IpMasterRelationQueryResultDTO response = new IpMasterRelationQueryResultDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIPCurrAutoLevel121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = inspectionService.getIpMaster(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            System.out.println(request.toString());
            logger.error("Exception Occured : " + ex.getMessage(), ex);
            response.setMessage(ex.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/ip/getIpSampleLevelHistoryList", method = RequestMethod.PUT)
    public @ResponseBody
    IpSampleLevelListResponseDTO getIpSampleLevelHistoryList(@RequestBody IpSampLevelQueryRequestDTO request) {
        IpSampleLevelListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIPCurrAutoLevel121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = inspectionService.getIpSampleLevelHistList(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            response = new IpSampleLevelListResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ ex.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ip/ipSampLevelQuery", method = RequestMethod.PUT)
    public IpSampLevelQueryResponseDTO getIpSampLevel(@RequestBody IpSampLevelQueryRequestDTO request) {
        IpSampLevelQueryResponseDTO response = new IpSampLevelQueryResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIPCurrAutoLevel121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = inspectionService.getIpSampLevel(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            System.out.println(request.toString());
            logger.error("Exception Occured : " + ex.getMessage(), ex);
            response.setMessage(ex.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ip/saveUpdateIpSampleLevelList", method = RequestMethod.PUT)
    public @ResponseBody IpSampLevelSaveUpdateRequestDTO saveUpdateIpSampleLevelList(@RequestBody IpSampLevelSaveUpdateRequestDTO request) {
        IpSampLevelSaveUpdateRequestDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIPCurrAutoLevel121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = inspectionService.saveUpdateIpSampLevel(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            response = new IpSampLevelSaveUpdateRequestDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ ex.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ip/deleteOrReactiveIpMasterRecord", method = RequestMethod.PUT) // Change naming Endpoint
    public @ResponseBody IpSampLevelSaveUpdateRequestDTO deleteOrReactiveIpMasterRecord(@RequestBody IpSampLevelSaveUpdateRequestDTO request) {
        IpSampLevelSaveUpdateRequestDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIPCurrAutoLevel121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = inspectionService.deleteOrReactiveIpMasterRecord(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            response = new IpSampLevelSaveUpdateRequestDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ ex.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ip/getProcessCodeByOperationStep", method = RequestMethod.PUT)
    public GProcessCodeResponseDTO getProcessCodeByOperationStep(@RequestBody GProcessCodeByOperationRequestDTO request) {
        GProcessCodeResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = inspectionService.getProcessCodeByOperationStep(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            response = new GProcessCodeResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ ex.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ip/getIpRecord", method = RequestMethod.PUT)
    public IpRecordResponseDTO getIpRecord (@RequestBody IpRecordRequestDTO request) {
        IpRecordResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpLotCertificationLetterRpt1092"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = inspectionService.getIpRecord(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            logger.error("Exception Occurred : " + ex.getMessage(), ex);
            response = new IpRecordResponseDTO();
            response.setMessage(ex.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ip/getIpLotCertificationLetterReport", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> getIpLotCertificationLetterReport(@RequestBody IpRecordRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpLotCertificationLetterRpt1092"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    ReportResponseDTO attachment = inspectionService.getIpLotCertificationLetterReport(req);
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

    @RequestMapping(value = "ip/getFAIRecordsEvaluation", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO getFAIRecordsEvaluation(@RequestBody IpFaiReportRequestDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpFirstArticleRpt1092"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = inspectionService.evaluateFAIRecordReviewedBy(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }
}

