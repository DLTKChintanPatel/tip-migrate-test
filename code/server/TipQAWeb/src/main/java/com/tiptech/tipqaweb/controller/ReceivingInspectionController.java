// LINT_TAG 4E68581A3CA3BC5BA89184ABB860FD9EFBFA1E631B36DE51B5238CAE9D28312D
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.AssociatedInventoryRequestDTO;
import com.tiptech.tipqadatamodel.dto.AssociatedInventoryResponseDTO;
import com.tiptech.tipqadatamodel.dto.AssociatedSubTierListRequestDTO;
import com.tiptech.tipqadatamodel.dto.AssociatedSubTierListResponseDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GetRiTransactListResponseDTO;
import com.tiptech.tipqadatamodel.dto.IpFaiReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.RIIdentificationRecordDTO;
import com.tiptech.tipqadatamodel.dto.RiFaiRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiMaintainLocByInspListRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiPriorityByInspListRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiPriorityListRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiPwadminRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiPwadminResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiRecordAuditListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiRecordDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiRecordRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiRecordResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiSetupResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiSkipLotTmplListRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiSkipLotTmplListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiSpecCriteriaListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiSpecCriteriaRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiSpecificCriteriaHistoryRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiToolUsageDTO;
import com.tiptech.tipqadatamodel.dto.RiTransactHistListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SaveMultipleRiSpecCritRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveRiSubTierAssociationRequestDTO;
import com.tiptech.tipqadatamodel.dto.UpdateAssociatedInventoriesRequestDTO;
import com.tiptech.tipqadatamodel.dto.ValidateRiSpecCritRequestDTO;
import com.tiptech.tipqadatamodel.dto.RIAssetUsageListResponseDTO;
import com.tiptech.tipqadatamodel.dto.DeleteMultipleAssetsRecordedRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiAssetUsageListSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiResultToolUsageHistResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiResultToolUsageHistRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiCriteriaMultiReqToolListRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiFaiReportRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.BusinessUnitOnlyRequestDTO;
import com.tiptech.tipqaservices.dto.GetCustomDataCalcRunTimeDataRequestDTO;
import com.tiptech.tipqaservices.dto.GetCustomDataCalcRunTimeDataResponseDTO;
import com.tiptech.tipqaservices.dto.GetRiTransactListRequestDTO;
import com.tiptech.tipqaservices.dto.InspectionMemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.QIFUploadDTO;
import com.tiptech.tipqaservices.dto.RIBlankCritInsertRequestDTO;
import com.tiptech.tipqaservices.dto.RIBlankCritModRequestDTO;
import com.tiptech.tipqaservices.dto.RICriteriaAuxRequestDTO;
import com.tiptech.tipqaservices.dto.RICriteriaAuxResponseDTO;
import com.tiptech.tipqaservices.dto.RICriteriaInsertRequestDTO;
import com.tiptech.tipqaservices.dto.RICriteriaListResponseDTO;
import com.tiptech.tipqaservices.dto.RICriteriaRequestDTO;
import com.tiptech.tipqaservices.dto.RIDeleteCriteriaRequestDTO;
import com.tiptech.tipqaservices.dto.RIFirstArticleRequestDTO;
import com.tiptech.tipqaservices.dto.RIFirstArticleResponseDTO;
import com.tiptech.tipqaservices.dto.RIIdentificationRequestDTO;
import com.tiptech.tipqaservices.dto.RIInspectSaveRequestDTO;
import com.tiptech.tipqaservices.dto.RIListResponseDTO;
import com.tiptech.tipqaservices.dto.RINonTraceableResultsResponseDTO;
import com.tiptech.tipqaservices.dto.RIPurchaseDetailResponseDTO;
import com.tiptech.tipqaservices.dto.RISetupRequestDTO;
import com.tiptech.tipqaservices.dto.RISetupVersionRequestDTO;
import com.tiptech.tipqaservices.dto.RITraceableResultsResponseDTO;
import com.tiptech.tipqaservices.dto.RITransactInventoryRequestDTO;
import com.tiptech.tipqaservices.dto.RITransactListRequestDTO;
import com.tiptech.tipqaservices.dto.RITransactListResponseDTO;
import com.tiptech.tipqaservices.dto.RITransactSplitRequestDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.ReprocessForAutomationReqDTO;
import com.tiptech.tipqaservices.dto.ReprocessForAutomationRespDTO;
import com.tiptech.tipqaservices.dto.RiCommonCritListResponseDTO;
import com.tiptech.tipqaservices.dto.RiCritReqToolsValidationResponseDTO;
import com.tiptech.tipqaservices.dto.RiCriteriaReqToolListRequestDTO;
import com.tiptech.tipqaservices.dto.RiCriteriaReqToolListResponseDTO;
import com.tiptech.tipqaservices.dto.RiMaintainLocByInspListResponseDTO;
import com.tiptech.tipqaservices.dto.RiMassReassignRequestDTO;
import com.tiptech.tipqaservices.dto.RiMassReassignResponseDTO;
import com.tiptech.tipqaservices.dto.RiMasterRequestDTO;
import com.tiptech.tipqaservices.dto.RiMasterResponseDTO;
import com.tiptech.tipqaservices.dto.RiMasterSaveRequestDTO;
import com.tiptech.tipqaservices.dto.RiNcHistoryRequestDTO;
import com.tiptech.tipqaservices.dto.RiNcHistoryResponseDTO;
import com.tiptech.tipqaservices.dto.RiPriorityByInspListResponseDTO;
import com.tiptech.tipqaservices.dto.RiPriorityDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.RiPriorityListResponseDTO;
import com.tiptech.tipqaservices.dto.RiPriorityUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RiPriorityUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.RiRecordAuditListRequestDTO;
import com.tiptech.tipqaservices.dto.RiRecordLocationUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RiRecordLocationUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.RiRecordPriorityUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RiRecordPriorityUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.RiResultSaveRequestDTO;
import com.tiptech.tipqaservices.dto.RiResultSaveResponseDTO;
import com.tiptech.tipqaservices.dto.RiSkipLotRequestDTO;
import com.tiptech.tipqaservices.dto.RiSkipLotTmplUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RiSkipLotTmplUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.RiToolUsageSaveResponseDTO;
import com.tiptech.tipqaservices.dto.RiTransactHistListRequestDTO;
import com.tiptech.tipqaservices.dto.RiTransactUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RiTransactUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SaveRiCommentRequestDTO;
import com.tiptech.tipqaservices.dto.SaveRiCommentResponseDTO;
import com.tiptech.tipqaservices.dto.SaveRiNumCustomDataCalcHistRequestDTO;
import com.tiptech.tipqaservices.dto.SaveRiSubtierSuppliersRequestDTO;
import com.tiptech.tipqaservices.dto.SelectSiRecordRequestDTO;
import com.tiptech.tipqaservices.dto.SelectSiRecordResponseDTO;
import com.tiptech.tipqaservices.dto.SrReceiverUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SrReceiverUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.dto.TcmInventoryListResponseDTO;
import com.tiptech.tipqaservices.dto.UpdateSiRecordTotalQtyRequestDTO;
import com.tiptech.tipqaservices.error.OptimisticLockException;
import com.tiptech.tipqaservices.service.ReceivingInspectionService;
import com.tiptech.tipqaservices.service.RecordLockingService;
import com.tiptech.tipqaservices.service.RiToolUsageService;
import com.tiptech.tipqaservices.service.UserInfo;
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

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

@RestController(value = "ReceivingInspectionController")
public class ReceivingInspectionController {

    final static Logger logger = LogManager.getLogger(ReceivingInspectionController.class);

    @Autowired
    private PushNotificationService pushNotificationService;

    @Autowired
    private ReceivingInspectionService receivingInspectionService;

    @Autowired
    private RecordLockingService recordLockingService;

    @Autowired
    private RiToolUsageService riToolUsageService;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "ri/queryRIList", method = RequestMethod.PUT)
    public RIListResponseDTO queryRiList(@RequestBody QueryRequestDTO req) {
        RIListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2", "RIfrmRiRecord70"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.queryRiList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RIListResponseDTO();
            logger.error(e.getMessage(), e);
            String message = StringUtils.isNotBlank(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ri/getRiRecordAuditList", method = RequestMethod.PUT)
    public RiRecordAuditListResponseDTO getRiRecordAuditList(@RequestBody RiRecordAuditListRequestDTO req) {
        RiRecordAuditListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2", "RIfrmRiRecord70"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.getRiRecordAuditList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RiRecordAuditListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ri/getRiTransactHistList", method = RequestMethod.PUT)
    public RiTransactHistListResponseDTO getRiTransactHistList(@RequestBody RiTransactHistListRequestDTO req) {
        RiTransactHistListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2", "RIfrmRiRecord70"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.getRiTransactHistList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RiTransactHistListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/getRiTransactList", method = RequestMethod.PUT)
    public GetRiTransactListResponseDTO getRiTransactList(@RequestBody GetRiTransactListRequestDTO req) {
        GetRiTransactListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4", "NCfrmNcProcess65", "SNfrmSnTestInsp5", "SNfrmSnConfiguration5", "SFEfrmSfeProcess822", "RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.getRiTransactList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new GetRiTransactListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ri/deleteOrReactivateRiRecord", method = RequestMethod.PUT)
    public BaseDTO deleteOrReactivateRiRecord(@RequestBody RiRecordDeleteRequestDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRiRecord70"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.deleteOrReactivateRiRecord(req);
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
    
    @RequestMapping(value = "ri/getRiIdentRecord", method = RequestMethod.PUT)
    public RIIdentificationRecordDTO getRiIdentificationRecord(@RequestBody RIIdentificationRequestDTO req) {
        RIIdentificationRecordDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2", "RIfrmRiRecord70", "TCMfrmInventoryMaster998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.getRiIdentificationRecord(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RIIdentificationRecordDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ri/commonCriteriaList", method = RequestMethod.PUT)
    public RiCommonCritListResponseDTO getRiCommCritList(@RequestBody BusinessUnitOnlyRequestDTO req) {
        RiCommonCritListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.getRiCommCritList(req);
                } else if (req == null) {
                    response = new RiCommonCritListResponseDTO();
                    response.setMessage("REQUEST_PARAMS_MISSING");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RiCommonCritListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ri/getRiCriteriaList", method = RequestMethod.PUT)
    public RICriteriaListResponseDTO getRiCriteriaList(@RequestBody RICriteriaRequestDTO req) {
        RICriteriaListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2", "RIfrmRiRecord70"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.getRiCriteriaList(req, false);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RICriteriaListResponseDTO();
            String message = StringUtils.isNotBlank(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            logger.error(message, e);
            response.setMessage(message);
        }
        return response;
    }
    
    
    //made a new criteria list call because other criteria call is doing way more then just returning a criteria list
    @RequestMapping(value = "ri/getRiSpecCriteriaList", method = RequestMethod.PUT)
    public RiSpecCriteriaListResponseDTO getRiSpecCriteriaList(@RequestBody RiSpecCriteriaRequestDTO req) { 
        RiSpecCriteriaListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRICriteria70"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.getRiSpecCriteriaList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RiSpecCriteriaListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ri/getRiSpecificCriteriaHistory", method = RequestMethod.PUT)
    public RiSpecCriteriaListResponseDTO getRiSpecificCriteriaHistory(@RequestBody RiSpecificCriteriaHistoryRequestDTO req) { 
        RiSpecCriteriaListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRiDefaultCriteria70", "RIfrmRICriteria70"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.getRiSpecificCriteriaHistory(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RiSpecCriteriaListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/saveRiCriteriaList", method = RequestMethod.PUT)
    public RICriteriaListResponseDTO saveRiCriteriaList(@RequestBody RIInspectSaveRequestDTO req) {
        RICriteriaListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcType372", "NCtsCreatePreNew349", "NCtsCreatePreSupRvw349", "NCtsCreatePrePredis349", "NCfrmNcProcess65", "RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.saveRiCriteriaList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RICriteriaListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ri/validateRiSpecCritList", method = RequestMethod.PUT)
    public ValidateRiSpecCritRequestDTO validateRiSpecCritList(@RequestBody ValidateRiSpecCritRequestDTO request){
        ValidateRiSpecCritRequestDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRICriteria70"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = receivingInspectionService.validateRiSpecCritList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new ValidateRiSpecCritRequestDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ri/createMultipleRiCriteriaFromCopyWiz", method = RequestMethod.PUT)
    public SaveMultipleRiSpecCritRequestDTO createMultipleRiCriteriaFromCopyWiz(@RequestBody SaveMultipleRiSpecCritRequestDTO request){
        SaveMultipleRiSpecCritRequestDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRICriteria70"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = receivingInspectionService.createMultipleRiCriteriaFromCopyWiz(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SaveMultipleRiSpecCritRequestDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/Ri/getRiTraceableResult", method = RequestMethod.PUT)
    public RITraceableResultsResponseDTO getRiTraceableResult(@RequestBody QueryRequestDTO req) { // QueryRequestDTO should be replaced with original request dto !!!!
        RITraceableResultsResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if(req != null && req.validate()) {
                response = null;
            }
        } catch (Exception e) {
            response = new RITraceableResultsResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/Ri/getRiNonTraceableResult", method = RequestMethod.PUT)
    public RINonTraceableResultsResponseDTO getRiNonTraceableResult(@RequestBody QueryRequestDTO req) { // QueryRequestDTO should be replaced with original request dto !!!!
        RINonTraceableResultsResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if(req != null && req.validate()) {
                response = null;
            }
        } catch (Exception e) {
            response = new RINonTraceableResultsResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ri/createRiIdentRecord", method = RequestMethod.PUT)
    public RIIdentificationRecordDTO createRiIdentificationRecord(@RequestBody RIIdentificationRecordDTO req) {
        RIIdentificationRecordDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRiRecord70"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = receivingInspectionService.createRiIdentificationRecord(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RIIdentificationRecordDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ri/updateRiIdentRecord", method = RequestMethod.PUT)
    public RIIdentificationRecordDTO updateRiIdentificationRecord(@RequestBody RIIdentificationRecordDTO req) {
        RIIdentificationRecordDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2", "RIfrmRiRecord70"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = receivingInspectionService.updateRiIdentificationRecord(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (OptimisticLockException oe) {
            // Issue 2407204: Optimistic lock conflict - friendly message for concurrent edits
            response = new RIIdentificationRecordDTO();
            logger.warn("Optimistic lock conflict for RI record: {}", oe.getMessage());
            response.setMessage(oe.getMessage());
        } catch (Throwable e) {
            response = new RIIdentificationRecordDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/getRiSetup", method = RequestMethod.PUT)
    public RiSetupResponseDTO getRiSetup(@RequestBody BusinessUnitOnlyRequestDTO req) {
        RiSetupResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpCharacteristicManagement4",  "RIfrmRiCharacteristicManagement2", "RIfrmRIInspect2", "RIfrmRICommCrit70", "RIfrmRiDefaultCriteria70", "RIfrmRiFirstArticle70", "RIfrmRiMaster70", "RIfrmRiSetup480",
        "RIfrmRICriteria70"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.getRiSetup(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RiSetupResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/getRiSetupVersion", method = RequestMethod.PUT)
    public RiSetupResponseDTO getRiSetupVersion(@RequestBody RISetupVersionRequestDTO req) {
        RiSetupResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRiSetup480"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.getRiSetupVersion(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RiSetupResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/saveRiSetup", method = RequestMethod.PUT)
    public RiSetupResponseDTO saveRiSetup(@RequestBody RISetupRequestDTO req) {
        RiSetupResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRiSetup480"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = receivingInspectionService.saveRiSetup(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RiSetupResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ri/getRiPriorityByInspList", method = RequestMethod.PUT)
    public RiPriorityByInspListResponseDTO getRiPriorityByInspList(@RequestBody RiPriorityByInspListRequestDTO req) {
        RiPriorityByInspListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmPriorityReceiver23"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = receivingInspectionService.getRiPriorityByInspList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RiPriorityByInspListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ri/updateRiRecordPriority", method = RequestMethod.PUT)
    public RiRecordPriorityUpdateResponseDTO updateRiRecordPriority(@RequestBody RiRecordPriorityUpdateRequestDTO req) {
        RiRecordPriorityUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmPriorityReceiver23"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = receivingInspectionService.updateRiRecordPriority(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RiRecordPriorityUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/updateSiRecordTotalQty", method = RequestMethod.PUT)
    public BaseDTO updateSiRecordTotalQty(@RequestBody UpdateSiRecordTotalQtyRequestDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = receivingInspectionService.updateSiRecordTotalQty(req);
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
    
    @RequestMapping(value = "ri/getRiMaintainLocByInspList", method = RequestMethod.PUT)
    public RiMaintainLocByInspListResponseDTO getRiMaintainLocByInspList(@RequestBody RiMaintainLocByInspListRequestDTO req) {
        RiMaintainLocByInspListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmLocationField2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = receivingInspectionService.getRiMaintainLocByInspList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RiMaintainLocByInspListResponseDTO();
            logger.error(e.getMessage(), e);
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ri/updateRiRecordLocation", method = RequestMethod.PUT)
    public RiRecordLocationUpdateResponseDTO updateRiRecordLocation(@RequestBody RiRecordLocationUpdateRequestDTO req) {
        RiRecordLocationUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmLocationField2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = receivingInspectionService.updateRiRecordLocation(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RiRecordLocationUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ri/getRiPriorityList", method = RequestMethod.PUT)
    public RiPriorityListResponseDTO getRiPriorityList(@RequestBody RiPriorityListRequestDTO req) {
        RiPriorityListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRiPriorityPart23", "RIfrmRiPriorityProject23", "RIfrmRiPriorityPo23"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = receivingInspectionService.getRiPriorityList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RiPriorityListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ri/updateSaveRiPriority", method = RequestMethod.PUT)
    public RiPriorityUpdateResponseDTO updateSaveRiPriority(@RequestBody RiPriorityUpdateRequestDTO req) {
        RiPriorityUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRiPriorityPart23", "RIfrmRiPriorityProject23", "RIfrmRiPriorityPo23"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = receivingInspectionService.updateSaveRiPriority(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RiPriorityUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/updateRiRecordsPriority", method = RequestMethod.PUT)
    public RiPriorityUpdateResponseDTO updateRiRecordsPriority(@RequestBody RiPriorityUpdateRequestDTO req) {
        RiPriorityUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRiPriorityPart23", "RIfrmRiPriorityProject23", "RIfrmRiPriorityPo23"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = receivingInspectionService.updateRiRecordsPriority(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RiPriorityUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/deleteRiPriority", method = RequestMethod.PUT)
    public BaseDTO deleteRiPriority(@RequestBody RiPriorityDeleteRequestDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRiPriorityPart23", "RIfrmRiPriorityProject23", "RIfrmRiPriorityPo23"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = receivingInspectionService.deleteRiPriority(req);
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
    
    @RequestMapping(value = "ri/saveRiTransactList", method = RequestMethod.PUT)
    public RITransactListResponseDTO saveRiTransactList(@RequestBody RITransactListRequestDTO req) {
        RITransactListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2", "RIfrmRiRecord70"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.saveRiTransactList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RITransactListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ri/getRiInspectAuxData", method = RequestMethod.PUT)
    public RICriteriaAuxResponseDTO getRiInspectAuxData(@RequestBody RICriteriaAuxRequestDTO req) {
        RICriteriaAuxResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.getRiInspectAuxData(req);
                } else if (req == null) {
                    response = new RICriteriaAuxResponseDTO();
                    response.setMessage("REQUEST_PARAMS_MISSING");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RICriteriaAuxResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    //riToolUsageService
    @RequestMapping(value = "ri/saveToolUsage", method = RequestMethod.PUT)
    public RiToolUsageSaveResponseDTO saveRiToolUsage(@RequestBody RiToolUsageDTO req) {
        RiToolUsageSaveResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if(req != null && req.validate()) {
                response = riToolUsageService.saveTool(req);
            } else if(req == null) {
                response = new RiToolUsageSaveResponseDTO();
                response.setMessage("REQUEST_PARAMS_MISSING");
            }
        } catch (Throwable e) {
            response = new RiToolUsageSaveResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/saveToolUsageList", method = RequestMethod.PUT)
    public RIAssetUsageListResponseDTO saveRiToolUsageList(@RequestBody RiAssetUsageListSaveRequestDTO req) {
        RIAssetUsageListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGTCalibration231", "IPfrmIpInspect4", "RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = riToolUsageService.saveAssetList(req);
                } else if (req == null) {
                    response = new RIAssetUsageListResponseDTO();
                    response.setMessage("REQUEST_PARAMS_MISSING");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RIAssetUsageListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/deleteToolUsage", method = RequestMethod.PUT)
    public SuccessDTO deleteRiToolUsage(@RequestBody RiToolUsageDTO req) {
        SuccessDTO response = new SuccessDTO();
        //this end-point is not being called from front-end
        try {
            if(req != null && req.validate()) {
                riToolUsageService.deleteTool(req);
                response.setSuccess(true);
            } else if(req == null) {
                response.setMessage("REQUEST_PARAMS_MISSING");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/deleteMultipleToolUsage", method = RequestMethod.PUT)
    public SuccessDTO deleteMultipleRiToolUsage(@RequestBody DeleteMultipleAssetsRecordedRequestDTO req) {
        SuccessDTO response = new SuccessDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGTCalibration231", "IPfrmIpInspect4", "RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    riToolUsageService.deleteMultipleTool(req);
                    response.setSuccess(true);
                } else if (req == null) {
                    response.setMessage("REQUEST_PARAMS_MISSING");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/assetsrecordedHistList", method = RequestMethod.PUT)
    public RiResultToolUsageHistResponseDTO getRiAssteRecordedHistList(@RequestBody RiResultToolUsageHistRequestDTO req) {
        RiResultToolUsageHistResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGTCalibration231", "IPfrmIpInspect4", "RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = riToolUsageService.getRiAssteRecordedHistList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RiResultToolUsageHistResponseDTO();
            logger.error(e.getMessage(), e);
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ri/modifyBlankCrit", method = RequestMethod.PUT)
    public RICriteriaListResponseDTO modifyBlankCriteria(@RequestBody RIBlankCritModRequestDTO req) {
        RICriteriaListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.modifyBlankCriteria(req);
                } else if (req == null) {
                    response = new RICriteriaListResponseDTO();
                    response.setMessage("REQUEST_PARAMS_MISSING");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RICriteriaListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ri/addBlankCritToInspect", method = RequestMethod.PUT)
    public RICriteriaListResponseDTO addBlankCriteria(@RequestBody RIBlankCritInsertRequestDTO req) {
        RICriteriaListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.addBlankCriteria(req);
                } else if (req == null) {
                    response = new RICriteriaListResponseDTO();
                    response.setMessage("REQUEST_PARAMS_MISSING");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RICriteriaListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ri/addCritToInspection", method = RequestMethod.PUT)
    public RICriteriaListResponseDTO addCritToInspection(@RequestBody RICriteriaInsertRequestDTO req) {
        RICriteriaListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.addCritToInspection(req);
                } else if (req == null) {
                    response = new RICriteriaListResponseDTO();
                    response.setMessage("REQUEST_PARAMS_MISSING");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RICriteriaListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/deleteCriteria", method = RequestMethod.PUT)
    public SuccessDTO deleteCriteriaRow(@RequestBody RIDeleteCriteriaRequestDTO req) {
        SuccessDTO response = new SuccessDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    receivingInspectionService.deleteCriteria(req);
                    response.setSuccess(true);
                } else if (req == null) {
                    response.setMessage("REQUEST_PARAMS_MISSING");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/getRiFirstArticle", method = RequestMethod.PUT)
    public RIFirstArticleResponseDTO getRiFirstArticle(@RequestBody RICriteriaAuxRequestDTO req) {
        RIFirstArticleResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2", "RIfrmRiRecord70"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.getRiFirstArticle(req);
                } else if (req == null) {
                    response = new RIFirstArticleResponseDTO();
                    response.setMessage("REQUEST_PARAMS_MISSING");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RIFirstArticleResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/saveRiFirstArticle", method = RequestMethod.PUT)
    public RIFirstArticleResponseDTO saveRiFirstArticle(@RequestBody RIFirstArticleRequestDTO req) throws Throwable {
        RIFirstArticleResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2", "RIfrmRiRecord70"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.saveRiFirstArticle(req);
                } else if (req == null) {
                    response = new RIFirstArticleResponseDTO();
                    response.setMessage("REQUEST_PARAMS_MISSING");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RIFirstArticleResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/getRiNcHistory", method = RequestMethod.PUT)
    public RiNcHistoryResponseDTO getRiNcHistory(@RequestBody RiNcHistoryRequestDTO req) {
        RiNcHistoryResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.getRiNcHistory(req);
                } else if (req == null) {
                    response = new RiNcHistoryResponseDTO();
                    response.setMessage("REQUEST_PARAMS_MISSING");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RiNcHistoryResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/saveRiResult", method = RequestMethod.PUT)
    public RiResultSaveResponseDTO saveRiResult(@RequestBody RiResultSaveRequestDTO req) {
        RiResultSaveResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRiRecord70", "RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.saveRiResult(req);
                } else if (req == null) {
                    response = new RiResultSaveResponseDTO();
                    response.setMessage("REQUEST_PARAMS_MISSING");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (OptimisticLockException oe) {
            // Issue 2407204: Optimistic lock conflict - friendly message for concurrent edits
            response = new RiResultSaveResponseDTO();
            logger.warn("Optimistic lock conflict for RI result record: {}", oe.getMessage());
            response.setMessage(oe.getMessage());
        } catch (Throwable e) {
            response = new RiResultSaveResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/splitRiTransact", method = RequestMethod.PUT)
    public RITransactListResponseDTO splitRiTransact(@RequestBody RITransactSplitRequestDTO req) {
        RITransactListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.splitRiTransact(req);
                } else if (req == null) {
                    response = new RITransactListResponseDTO();
                    response.setMessage("REQUEST_PARAMS_MISSING");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RITransactListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/getPurchasingDetail", method = RequestMethod.PUT)
    public RIPurchaseDetailResponseDTO getPurchaseDetail(@RequestBody RICriteriaAuxRequestDTO req) {
        RIPurchaseDetailResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2", "RIfrmRiRecord70"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.getPurchaseDetail(req);
                } else if (req == null) {
                    response = new RIPurchaseDetailResponseDTO();
                    response.setMessage("REQUEST_PARAMS_MISSING");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RIPurchaseDetailResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/addCriteriaRow", method = RequestMethod.PUT)
    public RICriteriaListResponseDTO addCriteriaRow(@RequestBody RIInspectSaveRequestDTO req) {
        RICriteriaListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.addCriteriaRow(req);
                } else if (req == null) {
                    response = new RICriteriaListResponseDTO();
                    response.setMessage("REQUEST_PARAMS_MISSING");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RICriteriaListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/addRemainingCriteriaRows", method = RequestMethod.PUT)
    public RICriteriaListResponseDTO addRemainingCriteriaRows(@RequestBody RIInspectSaveRequestDTO req) {
        RICriteriaListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.addRemainingCriteriaRows(req);
                } else if (req == null) {
                    response = new RICriteriaListResponseDTO();
                    response.setMessage("REQUEST_PARAMS_MISSING");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RICriteriaListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/deleteCriteriaRow", method = RequestMethod.PUT)
    public SuccessDTO deleteCriteriaRow(@RequestBody RIInspectSaveRequestDTO req) {
        SuccessDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.deleteCriteriaRow(req);
                } else if (req == null) {
                    response = new SuccessDTO();
                    response.setMessage("REQUEST_PARAMS_MISSING");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new SuccessDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ri/reverseRiRecord", method = RequestMethod.PUT)
    public RIIdentificationRecordDTO reverseRiRecord(@RequestBody RIIdentificationRequestDTO req) {
        RIIdentificationRecordDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2", "RIfrmRiRecord70"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    RecordLockingResponseDTO lockRes = recordLockingService.lockRecord(req.getRisn(), "RI", userInfo.getLoginId(), req.getBusinessUnit(), false);
                    if (lockRes.isSuccess()) {
                        pushNotificationService.publish("RI" + req.getRisn() + req.getBusinessUnit(), lockRes.getLockStatus());
                    } else {
                        response = new RIIdentificationRecordDTO();
                        response.setMessage("UNABLE_TO_GET_LOCK");
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                        return response;
                    }

                    response = receivingInspectionService.reverseRiRecord(req);

                    lockRes = recordLockingService.unLockRecord(req.getRisn(), "RI", userInfo.getLoginId(), req.getBusinessUnit());

                } else if (req == null) {
                    response = new RIIdentificationRecordDTO();
                    response.setMessage("REQUEST_PARAMS_MISSING");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RIIdentificationRecordDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ri/getRiMaster", method = RequestMethod.PUT)
    public RiMasterResponseDTO getRiMaster(@RequestBody RiMasterRequestDTO req) {
        RiMasterResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.getRiMaster(req);
                } else if (req == null) {
                    response = new RiMasterResponseDTO();
                    response.setMessage("REQUEST_PARAMS_MISSING");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RiMasterResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ri/saveRiMaster", method = RequestMethod.PUT)
    public SuccessDTO saveRiMaster(@RequestBody RiMasterSaveRequestDTO req) {
        SuccessDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.saveRiMaster(req);
                } else if (req == null) {
                    response = new SuccessDTO();
                    response.setMessage("REQUEST_PARAMS_MISSING");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new SuccessDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    //
    @RequestMapping(value = "ri/skipRiInspect", method = RequestMethod.PUT)
    public RIIdentificationRecordDTO skipRiInspect(@RequestBody RiSkipLotRequestDTO req) {
        RIIdentificationRecordDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.skipRiInspect(req);
                } else if (req == null) {
                    response = new RIIdentificationRecordDTO();
                    response.setMessage("REQUEST_PARAMS_MISSING");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RIIdentificationRecordDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/getSiRecordsByPOWithRemainingQty", method = RequestMethod.PUT)
    public SelectSiRecordResponseDTO getSiRecordsByPOWithRemainingQty(@RequestBody SelectSiRecordRequestDTO req) {
        SelectSiRecordResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if(req != null && req.validate()) {
                response = receivingInspectionService.getSiRecordsByPOWithRemainingQty(req);
            } else if(req == null) {
                response = new SelectSiRecordResponseDTO();
                response.setMessage("REQUEST_PARAMS_MISSING");
            }
        } catch (Throwable e) {
            response = new SelectSiRecordResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ri/updateSaveRiTransact", method = RequestMethod.PUT)
    public RiTransactUpdateResponseDTO updateSaveRiTransact(@RequestBody RiTransactUpdateRequestDTO req) {
        RiTransactUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRiRecord70"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.updateSaveRiTransact(req);
                } else if (req == null) {
                    response = new RiTransactUpdateResponseDTO();
                    response.setMessage("REQUEST_PARAMS_MISSING");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RiTransactUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/saveRiComment", method = RequestMethod.PUT)
    public SaveRiCommentResponseDTO saveRiComment(@RequestBody SaveRiCommentRequestDTO req) {
        SaveRiCommentResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRiRecord70"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.saveRiComment(req);
                } else if (req == null) {
                    response = new SaveRiCommentResponseDTO();
                    response.setMessage("REQUEST_PARAMS_MISSING");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveRiCommentResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "sr/updateSaveSrReceiver", method = RequestMethod.PUT)
    public SrReceiverUpdateResponseDTO updateSaveSrReceiver(@RequestBody SrReceiverUpdateRequestDTO req) {
        SrReceiverUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRiRecord70"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.updateSaveSrReceiver(req);
                } else if (req == null) {
                    response = new SrReceiverUpdateResponseDTO();
                    response.setMessage("REQUEST_PARAMS_MISSING");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new SrReceiverUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ri/getRiSkipLotTmplList", method = RequestMethod.PUT)
    public RiSkipLotTmplListResponseDTO getRiSkipLotTmplList(@RequestBody RiSkipLotTmplListRequestDTO req) {
        RiSkipLotTmplListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRISkipLotTmpl70"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.getRiSkipLotTmplList(req);
                } else if (req == null) {
                    response = new RiSkipLotTmplListResponseDTO();
                    response.setMessage("REQUEST_PARAMS_MISSING");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RiSkipLotTmplListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ri/updateSaveRiSkipLotTmpl", method = RequestMethod.PUT)
    public RiSkipLotTmplUpdateResponseDTO updateSaveRiSkipLotTmpl(@RequestBody RiSkipLotTmplUpdateRequestDTO req) {
        RiSkipLotTmplUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRISkipLotTmpl70"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.updateSaveRiSkipLotTmpl(req);
                } else if (req == null) {
                    response = new RiSkipLotTmplUpdateResponseDTO();
                    response.setMessage("REQUEST_PARAMS_MISSING");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new RiSkipLotTmplUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    
    @RequestMapping(value = "ri/getAssociatedInventories", method = RequestMethod.PUT)
    public AssociatedInventoryResponseDTO getAssociatedInventories(@RequestBody AssociatedInventoryRequestDTO req) {
        AssociatedInventoryResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if(req != null && req.validate()) {
                response = receivingInspectionService.getAssociatedInventories(req);
            }
        } catch (Throwable e) {
            response = new AssociatedInventoryResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ri/validateInspectionCompleteForInventoryList", method = RequestMethod.PUT)
    public AssociatedInventoryResponseDTO validateInspectionCompleteForInventoryList(@RequestBody RiResultSaveRequestDTO req) {
        AssociatedInventoryResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.validateInspectionCompleteForInventoryList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new AssociatedInventoryResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ri/updateAssociatedInventories", method = RequestMethod.PUT)
    public BaseDTO updateAssociatedInventories(@RequestBody UpdateAssociatedInventoriesRequestDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    receivingInspectionService.updateInventoryAndTraceable(req);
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
    
    @RequestMapping(value = "ri/uploadRiCriteriaResults", method = RequestMethod.PUT)
    public RICriteriaListResponseDTO uploadRiCriteriaResults (@RequestBody QIFUploadDTO request){
        RICriteriaListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = receivingInspectionService.uploadRiCriteriaResults(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable th) {
            logger.error("Service failed due to unexpected exception: " + th.getMessage(), th);
            response = new RICriteriaListResponseDTO();
            response.setMessage(th.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ri/saveRiTransactListFromNC", method = RequestMethod.PUT)
    public BaseDTO saveRiTransactListFromNC (@RequestBody RITransactListRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = receivingInspectionService.saveRiTransactListFromNC(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable th) {
            logger.error("Service failed due to unexpected exception: " + th.getMessage(), th);
            response = new BaseDTO();
            response.setMessage(th.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ri/getTcmInventoryListForRiTransacts", method = RequestMethod.PUT)
    public TcmInventoryListResponseDTO getTcmInventoryListForRiTransacts(@RequestBody RITransactInventoryRequestDTO req) {
        TcmInventoryListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = receivingInspectionService.getTcmInventoryListForRiTransacts(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable th) {
            logger.error("Service failed due to unexpected exception: " + th.getMessage(), th);
            response = new TcmInventoryListResponseDTO();
            response.setMessage(th.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/getRiCriteriaReqToolList", method = RequestMethod.PUT)
    public RiCriteriaReqToolListResponseDTO getRiCriteriaReqToolList(@RequestBody RiCriteriaReqToolListRequestDTO request){
        RiCriteriaReqToolListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRICommCrit70", "RIfrmRICriteria70"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = receivingInspectionService.getRiCriteriaReqToolList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e){
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new RiCriteriaReqToolListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ri/getRiMultiCriteriaReqToolList", method = RequestMethod.PUT)
    public RiCriteriaReqToolListResponseDTO getRiMultiCriteriaReqToolList(@RequestBody RiCriteriaMultiReqToolListRequestDTO request){
        RiCriteriaReqToolListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGTCalibration231", "IPfrmIpInspect4", "RIfrmRIInspect2"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null) {
                    response = receivingInspectionService.getRiMultiCriteriaReqToolList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e){
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new RiCriteriaReqToolListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ri/getRiCritRequiredToolsValidationData", method = RequestMethod.PUT)
    public RiCritReqToolsValidationResponseDTO getRiCritRequiredToolsValidationData(@RequestBody RICriteriaRequestDTO request) throws Throwable {
        RiCritReqToolsValidationResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = receivingInspectionService.getRiCritRequiredToolsValidationData(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e){
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new RiCritReqToolsValidationResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ri/saveRiSubTierAssociation", method = RequestMethod.PUT)
    public BaseDTO SaveRiSubTierAssociation(@RequestBody SaveRiSubTierAssociationRequestDTO request) {
        BaseDTO response = new BaseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null) {
                    receivingInspectionService.SaveRiSubTierAssociation(request, false);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ri/getRiCustomDataCalcRunTimeData", method = RequestMethod.PUT)
    public GetCustomDataCalcRunTimeDataResponseDTO getRiCustomDataCalcRunTimeData(@RequestBody GetCustomDataCalcRunTimeDataRequestDTO request) {
        GetCustomDataCalcRunTimeDataResponseDTO response = new GetCustomDataCalcRunTimeDataResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = receivingInspectionService.getRiCustomDataCalcRunTimeData(request);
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
    
    @RequestMapping(value = "ri/saveRiNumCustomDataCalcHist", method = RequestMethod.PUT)
    public SaveRiNumCustomDataCalcHistRequestDTO saveRiNumCustomDataCalcHist(@RequestBody SaveRiNumCustomDataCalcHistRequestDTO request) {
        SaveRiNumCustomDataCalcHistRequestDTO response = new SaveRiNumCustomDataCalcHistRequestDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = receivingInspectionService.saveRiNumCustomDataCalcHist(request);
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
    
    @RequestMapping(value = "ri/getAssociatedSupplierSubtiersList", method = RequestMethod.PUT)
    public AssociatedSubTierListResponseDTO getAssociatedSupplierSubtiersList(@RequestBody AssociatedSubTierListRequestDTO request) {
        AssociatedSubTierListResponseDTO response = new AssociatedSubTierListResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = receivingInspectionService.getAssociatedSupplierSubtiersList(request);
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

    @RequestMapping(value = "ri/saveRiSubtierSuppliers", method = RequestMethod.PUT)
    public BaseDTO SaveRiSubtierSuppliers(@RequestBody SaveRiSubtierSuppliersRequestDTO request){
        BaseDTO response = new BaseDTO();
        //this end-point is not being called from front-end
        try {
            if (request != null) {
                response = receivingInspectionService.SaveRiSubtierSuppliers(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/RIInspection/memotext", method = RequestMethod.PUT)
    public MemoResponseDTO ipInspectionMemoText(@RequestBody InspectionMemoRequestDTO req) {
        MemoResponseDTO memoResponseDTO = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    memoResponseDTO = receivingInspectionService.getMemoText(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            memoResponseDTO = new MemoResponseDTO();
            memoResponseDTO.setMessage(th.getMessage());
            memoResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return memoResponseDTO;
    }

    @RequestMapping(value = "ri/reprocessForAutomation", method = RequestMethod.PUT)
    public ReprocessForAutomationRespDTO reprocessForAutomation(@RequestBody ReprocessForAutomationReqDTO req) {
        ReprocessForAutomationRespDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.reprocessForAutomation(req);
                } else if (req == null) {
                    response = new ReprocessForAutomationRespDTO();
                    response.setMessage("REQUEST_PARAMS_MISSING");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new ReprocessForAutomationRespDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/queryRecordsInRange", method = RequestMethod.PUT)
    public SuccessDTO queryRecordsInRange (@RequestBody RiFaiRequestDTO req ) {
        SuccessDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.queryRecordsInRange(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SuccessDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ri/massReassign", method = RequestMethod.PUT)
    public RiMassReassignResponseDTO massReassign (@RequestBody RiMassReassignRequestDTO req ) {
        RiMassReassignResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.massReassign(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            String message = StringUtils.isNotBlank(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response = new RiMassReassignResponseDTO();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ri/pwAdmin", method = RequestMethod.PUT)
    public RiPwadminResponseDTO pwAdmin (@RequestBody RiPwadminRequestDTO req ) {
        RiPwadminResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmGMotd326","RIfrmRIInspect2","RIfrmRiSetup480","RIfrmRICriteria70"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.getPwAdmin(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            String message = StringUtils.isNotBlank(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response = new RiPwadminResponseDTO();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ri/getFaiReport", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> getFaiReport(@RequestBody RiFaiReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRiFirstArticleRpt36"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                ReportResponseDTO attachment = receivingInspectionService.getFaiReport(req);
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

    @RequestMapping(value = "ri/getRiRecord", method = RequestMethod.PUT)
    public RiRecordResponseDTO getRiRecord (@RequestBody RiRecordRequestDTO request){
        RiRecordResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2", "SFEfrmSfeProcess822", "SNfrmSnTestInsp5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = receivingInspectionService.getRiRecord(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            logger.error("Exception Occured : " + ex.getMessage(), ex);
            response = new RiRecordResponseDTO();
            response.setMessage(ex.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "ri/getRiLotCertificationLetterReport", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> getRiLotCertificationLetterReport(@RequestBody RiRecordRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    ReportResponseDTO attachment = receivingInspectionService.getRiLotCertificationLetterReport(req);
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

    @RequestMapping(value = "ri/getFAIRecordsEvaluation", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO getFAIRecordsEvaluation(@RequestBody RiFaiReportRequestDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRiFirstArticleRpt36"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = receivingInspectionService.evaluateFAIRecordReviewedBy(req);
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

    @RequestMapping(value = "ri/validateInitialization", method = RequestMethod.PUT)
    public BaseDTO validateInitialization(@RequestBody RICriteriaRequestDTO req) {
        BaseDTO response = new BaseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try {
            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = receivingInspectionService.validateInitialization(req);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            String message = StringUtils.isNotBlank(ex.getMessage()) ? ex.getMessage() : ex.getClass().getName();
            logger.error(message, ex);
            response.setMessage(message);
        }
        return response;
    }
}

