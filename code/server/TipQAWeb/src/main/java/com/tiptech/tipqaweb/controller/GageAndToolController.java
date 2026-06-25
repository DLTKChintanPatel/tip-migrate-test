// LINT_TAG FFCA85C1F6BE6C11512FF452AD0F259360A592C7EE3E007F897CAF67058C68BF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaweb.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.aspect.Loggable;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CopyWizardGtmasterRecordsSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.DeleteGtProcessRowRequestDTO;
import com.tiptech.tipqadatamodel.dto.GageRRAnalysisQueryResonseDTO;
import com.tiptech.tipqadatamodel.dto.GetAssetStatusListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetCalRecordRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetCalRecordResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtAssetHistoryDTO;
import com.tiptech.tipqadatamodel.dto.GtCalibrationHistoryRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtCalibrationScheduleDTO;
import com.tiptech.tipqadatamodel.dto.GtCertificationLetterDTO;
import com.tiptech.tipqadatamodel.dto.GtConsumablesListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtConsumablesSaveUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtConsumablesSaveUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtInactiveToolsRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtIntervalResultRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtInventorySaveUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtInventorySaveUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtMasterDeleteReactiveDTO;
import com.tiptech.tipqadatamodel.dto.GtMasterRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtOverdueAssetsReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtPmHistoryReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtPmScheduleDTO;
import com.tiptech.tipqadatamodel.dto.GtPreviewCritRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtPreviewCritResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtProcCalibResultsResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtProcessReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtProcessResponseDTO;
// RECONCILIATION: Import DTOs for selection validation
import com.tiptech.tipqadatamodel.dto.GtProcessSelectionValidationRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtProcessSelectionValidationResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtReorderPointReportDTO;
import com.tiptech.tipqadatamodel.dto.GtReprintReceiptsRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtResultToolUsageRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtResultToolUsageResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtToolCurrentlyInUseReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtToolFamilyRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtToolUsageDTO;
import com.tiptech.tipqadatamodel.dto.GtToolUsageSaveResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtToolUseRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtTransactionOutCvsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveUpdateGtProcessRequestDTO;
import com.tiptech.tipqadatamodel.dto.StandardToolUsedHistoryResponseDTO;
import com.tiptech.tipqadatamodel.dto.StandardToolUsedResponseList;
import com.tiptech.tipqadatamodel.dto.GtAssetUsageListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtAssetUsageListSaveDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtResultToolUsageHistResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtResultToolUsageHistRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ConsumableTransactionRequestDTO;
import com.tiptech.tipqaservices.dto.ConsumableTransactionResponseDTO;
import com.tiptech.tipqaservices.dto.CopyGtCalCritsRequestDTO;
import com.tiptech.tipqaservices.dto.CopyWizardGtmasterRecordsSaveResponseDTO;
import com.tiptech.tipqaservices.dto.DateOfExpectedReturnForGtCheckOutRequestDTO;
import com.tiptech.tipqaservices.dto.DateOfExpectedReturnForGtCheckOutResponseDTO;
import com.tiptech.tipqaservices.dto.ExistingCriteriaRequestDTO;
import com.tiptech.tipqaservices.dto.ExistingCriteriaResponseDTO;
import com.tiptech.tipqaservices.dto.GageRRAnalysisQueryRequestDTO;
import com.tiptech.tipqaservices.dto.GageRRDetailsRequestDTO;
import com.tiptech.tipqaservices.dto.GageRRDetailsResponseDTO;
import com.tiptech.tipqaservices.dto.GetAssetStatusListResponseDTO;
import com.tiptech.tipqaservices.dto.GetGtToolUseResponseDTO;
import com.tiptech.tipqaservices.dto.GetToolsForLabelRequestDTO;
import com.tiptech.tipqaservices.dto.GetToolsForLabelResponseDTO;
import com.tiptech.tipqaservices.dto.GetTransactionInByEmployeeListRequestDTO;
import com.tiptech.tipqaservices.dto.GetTransactionInByEmployeeListResponseDTO;
import com.tiptech.tipqaservices.dto.GetTransactionInFromCustomerListRequestDTO;
import com.tiptech.tipqaservices.dto.GetTransactionInFromCustomerListResponseDTO;
import com.tiptech.tipqaservices.dto.GetTransactionInFromSupplierListRequestDTO;
import com.tiptech.tipqaservices.dto.GetTransactionInFromSupplierListResponseDTO;
import com.tiptech.tipqaservices.dto.GetTransactionInFromTransferListRequestDTO;
import com.tiptech.tipqaservices.dto.GetTransactionInFromTransferListResponseDTO;
import com.tiptech.tipqaservices.dto.GtAssetTransactionsResponseDTO;
import com.tiptech.tipqaservices.dto.GtCalCSVGenerateRequestDTO;
import com.tiptech.tipqaservices.dto.GtCalResultRequestDTO;
import com.tiptech.tipqaservices.dto.GtCalResultResponseDTO;
import com.tiptech.tipqaservices.dto.GtCalibStdToolSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.GtConsumablesListRequestDTO;
import com.tiptech.tipqaservices.dto.GtCriteriaReqToolListRequestDTO;
import com.tiptech.tipqaservices.dto.GtCriteriaReqToolListResponseDTO;
import com.tiptech.tipqaservices.dto.GtIntervalResultResponseListDTO;
import com.tiptech.tipqaservices.dto.GtInventoryListRequestDTO;
import com.tiptech.tipqaservices.dto.GtInventoryListResponseDTO;
import com.tiptech.tipqaservices.dto.GtInventoryTransListRequestDTO;
import com.tiptech.tipqaservices.dto.GtInventoryTransListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtMasterReportRequestDTO;
import com.tiptech.tipqaservices.dto.GtMasterResponseDTO;
import com.tiptech.tipqaservices.dto.GtPrevMaintSchedulingResponseDTO;
import com.tiptech.tipqaservices.dto.GtProcCalibPmResultsRequestDTO;
import com.tiptech.tipqaservices.dto.GtRRAnalysisReportRequestDTO;
import com.tiptech.tipqaservices.dto.GtRRValuesDTO;
import com.tiptech.tipqaservices.dto.GtReverseRequestDTO;
import com.tiptech.tipqaservices.dto.GtStockRoomListResponse;
import com.tiptech.tipqaservices.dto.GtToolFamilyListResponseDTO;
import com.tiptech.tipqaservices.dto.GtTransSaveRequestDTO;
import com.tiptech.tipqaservices.dto.GtTransSaveResponseDTO;
import com.tiptech.tipqaservices.dto.GtTransactionInByEmployeeResponseDTO;
import com.tiptech.tipqaservices.dto.GtTransactionOutByEmployeeResponseDTO;
import com.tiptech.tipqaservices.dto.GtTransactionOutToCustResponseDTO;
import com.tiptech.tipqaservices.dto.GtTransactionOutToSupResponseDTO;
import com.tiptech.tipqaservices.dto.GtTransactionOutToTransResponseDTO;
import com.tiptech.tipqaservices.dto.GtTypeGetRequestDTO;
import com.tiptech.tipqaservices.dto.GtTypeRespDTO;
import com.tiptech.tipqaservices.dto.GtUpdateCaliResultsRequestDTO;
import com.tiptech.tipqaservices.dto.RecordLockingRequestDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.SaveGtIntervalResultRequestDTO;
import com.tiptech.tipqaservices.dto.SaveGtIssuedToUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SaveGtIssuedToUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SaveGtTransactionInByEmployeeRequestDTO;
import com.tiptech.tipqaservices.dto.SaveGtTransactionInFromCustomerRequestDTO;
import com.tiptech.tipqaservices.dto.SaveGtTransactionInFromCustomerResponseDTO;
import com.tiptech.tipqaservices.dto.SaveGtTransactionInFromSupplierRequestDTO;
import com.tiptech.tipqaservices.dto.SaveGtTransactionInFromSupplierResponseDTO;
import com.tiptech.tipqaservices.dto.SaveGtTransactionInTransferInResponseDTO;
import com.tiptech.tipqaservices.dto.SaveGtTransactionOutRequestDTO;
import com.tiptech.tipqaservices.dto.SaveUpdateRecordToolUsagesRequestDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.service.GageAndToolService;
import com.tiptech.tipqaservices.service.GtReportService;
import com.tiptech.tipqaservices.service.RecordLockingService;
import com.tiptech.tipqaservices.service.SaveGtTransactionInTransferInRequestDTO;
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
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpServletRequest;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;

import static org.springframework.http.MediaType.APPLICATION_FORM_URLENCODED_VALUE;

@RestController(value = "GageAndToolController")
public class GageAndToolController {
    
    final static Logger logger = LogManager.getLogger(GageAndToolController.class);
    
    @Autowired
    private GageAndToolService gageAndToolService;
    
    @Autowired
    private GtReportService gtReportService;

    @Autowired
    private RecordLockingService recordLockingService;

    @Autowired
    private PushNotificationService pushNotificationService;

    @Autowired
    private HttpSession httpSession;

    @Autowired
    private ObjectMapper objectMapper;

    @Loggable
    @RequestMapping(value = "gt/toolTypeStockRoomRel", method = RequestMethod.PUT)
    public @ResponseBody GtStockRoomListResponse getCustomer(@RequestBody BaseRequestDTO req){
        GtStockRoomListResponse response = null;
        //this end-point is being called from  generic component used in app.html (asset-type-stock-room-select)
        try {
                if (req != null && req.validate()) {
                    response = gageAndToolService.getToolTypeToStockRoomLocation(req);
                }
        } catch (Throwable e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new GtStockRoomListResponse();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "gt/queryAssetTrans", method = RequestMethod.PUT)
    public @ResponseBody GtAssetTransactionsResponseDTO queryAssetTrans(@RequestBody QueryRequestDTO req){
        GtAssetTransactionsResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmViewToolGTTransactions233", "GTfrmGtMaintBase231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = gageAndToolService.queryAssetTrans(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new GtAssetTransactionsResponseDTO();
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "gt/deleteReactiveGtMaster", method = RequestMethod.PUT)
    public @ResponseBody GtMasterDeleteReactiveDTO deleteReactiveGtMaster(@RequestBody GtMasterDeleteReactiveDTO req){
        GtMasterDeleteReactiveDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtMassInventoryUpdate233", "GTfrmGtMaintBase231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = gageAndToolService.deleteReactiveGtMaster(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new GtMasterDeleteReactiveDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "gt/getGtType", method = RequestMethod.PUT)
    public @ResponseBody GtTypeRespDTO getGtType(@RequestBody GtTypeGetRequestDTO req){
        GtTypeRespDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtRepair233", "GTfrmGtMaintBase231", "GTfrmCheckInCustomer233", "GTfrmCheckInEmp233", "GTfrmCheckInSupplier233", "'GTfrmTransferInEmp233", "GTfrmCheckOutCustomer233",
            "GTfrmCheckOutEmp233", "GTfrmCheckOutSupplier233", "GTfrmTransferOutEmp233", "GTfrmConsumableTransaction1156", "GTfrmGtIssuedToUpdate233", "GTfrmGtMassInventoryUpdate233"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = gageAndToolService.getGtType(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new GtTypeRespDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/gt/saveOrUpdateGtmaster", method = RequestMethod.PUT)
    public GtMasterResponseDTO saveOrupdateGtmaster(@RequestBody GtMasterRequestDTO request) {
        GtMasterResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtMaintBase231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = gageAndToolService.saveOrUpdateGtMaster(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtMasterResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/api/gt/saveOrUpdateGtmaster", method = RequestMethod.PUT)
    public GtMasterResponseDTO saveOrupdateGtmasterAPI(@RequestBody Map<String, Object> requestBody) {
        GtMasterResponseDTO response = null;
        GtMasterRequestDTO request = objectMapper.convertValue(requestBody, GtMasterRequestDTO.class);
        if (requestBody != null) {
            request.setPresentFields(new HashSet<String>(requestBody.keySet()));
        }
        try {
            response = gageAndToolService.saveOrUpdateGtMaster(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtMasterResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/gt/getMaintenanceDetails", method = RequestMethod.PUT)
    public GtIntervalResultResponseListDTO getGtIntervalResult(@RequestBody GtIntervalResultRequestDTO request){
        GtIntervalResultResponseListDTO response = null;
        //this end-point is being called from a generic component tip-maintenance-details
        try{
            response = gageAndToolService.getGtIntervalResult(request);
        } catch(Exception e){
            logger.error(e.getMessage(), e);
            response = new GtIntervalResultResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/gt/saveOrUpdateMaintenanceDetails", method = RequestMethod.PUT)
    public SuccessDTO saveOrUpdateGtIntervalResult(@RequestBody SaveGtIntervalResultRequestDTO request){
        SuccessDTO response = null;
        //this end-point is being called from a generic component tip-maintenance-details
        try{
            response = gageAndToolService.saveOrUpdateGtIntervalResult(request);
        } catch(Exception e){
            logger.error(e.getMessage(), e);
            response = new SuccessDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    
    @RequestMapping(value = "/gt/saveGtTransactionInFromSupplier", method = RequestMethod.PUT)
    public SaveGtTransactionInFromSupplierResponseDTO saveGtTransactionInFromSupplier(@RequestBody SaveGtTransactionInFromSupplierRequestDTO request) {
        SaveGtTransactionInFromSupplierResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmCheckInCustomer233", "GTfrmCheckInEmp233", "GTfrmCheckInSupplier233", "GTfrmTransferInEmp233"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.saveTransactionInFromSupplier(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new SaveGtTransactionInFromSupplierResponseDTO();
            String msg = StringUtils.isNotBlank(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(msg);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/gt/saveGtTransactionInFromCustomer", method = RequestMethod.PUT)
    public SaveGtTransactionInFromCustomerResponseDTO saveGtTransactionInFromCustomer(@RequestBody SaveGtTransactionInFromCustomerRequestDTO request) {
        SaveGtTransactionInFromCustomerResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmCheckInCustomer233", "GTfrmCheckInEmp233", "GTfrmCheckInSupplier233", "GTfrmTransferInEmp233"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.saveTransactionInFromCustomer(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new SaveGtTransactionInFromCustomerResponseDTO();
            String msg = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(msg);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/gt/checkInTransactionInByEmployee", method = RequestMethod.PUT)
    public GtTransactionInByEmployeeResponseDTO checkInTransactionInByEmployee(@RequestBody SaveGtTransactionInByEmployeeRequestDTO request){
        GtTransactionInByEmployeeResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmCheckInCustomer233", "GTfrmCheckInEmp233", "GTfrmCheckInSupplier233", "GTfrmTransferInEmp233"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.checkInTransactionInByEmployee(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Throwable e){
            logger.error(e.getMessage(), e);
            response = new GtTransactionInByEmployeeResponseDTO();
            String msg = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(msg);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/gt/saveGtTransactionInTransferIn", method = RequestMethod.PUT)
    public SaveGtTransactionInTransferInResponseDTO saveGtTransactionInTransferIn(@RequestBody SaveGtTransactionInTransferInRequestDTO request) {
        SaveGtTransactionInTransferInResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmCheckInCustomer233", "GTfrmCheckInEmp233", "GTfrmCheckInSupplier233", "GTfrmTransferInEmp233"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.saveGtTransactionInTransferIn(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new SaveGtTransactionInTransferInResponseDTO();
            String msg = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(msg);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/gt/getTransactionInFromSupplierList", method = RequestMethod.PUT)
    public GetTransactionInFromSupplierListResponseDTO getTransactionInFromSupplierList(@RequestBody GetTransactionInFromSupplierListRequestDTO request) {
        GetTransactionInFromSupplierListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmCheckInCustomer233", "GTfrmCheckInEmp233", "GTfrmCheckInSupplier233", "GTfrmTransferInEmp233", "GTfrmCheckOutCustomer233",
                "GTfrmCheckOutEmp233", "GTfrmCheckOutSupplier233", "GTfrmTransferOutEmp233"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.getTransactionInFromSupplierList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetTransactionInFromSupplierListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/gt/getAssetStatusList", method = RequestMethod.PUT)
    public GetAssetStatusListResponseDTO getAssetStatusList(@RequestBody GetAssetStatusListRequestDTO request) {
        GetAssetStatusListResponseDTO response = null;
        //end point is being used from assetNumberFindForm
        try {
                if (request != null && request.validate()) {
                    response = gageAndToolService.getAssetStatusList(request);
                }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetAssetStatusListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/gt/getTransactionInFromTransferList", method = RequestMethod.PUT)
    public GetTransactionInFromTransferListResponseDTO getTransactionInFromTransferList(@RequestBody GetTransactionInFromTransferListRequestDTO request) {
        GetTransactionInFromTransferListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmCheckInEmp233", "GTfrmCheckInSupplier233", "GTfrmCheckInSupplier233", "GTfrmTransferInEmp233",
                "GTfrmCheckOutCustomer233", "GTfrmCheckOutEmp233", "GTfrmCheckOutSupplier233", "GTfrmTransferOutEmp233"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.getTransactionInFromTransferList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetTransactionInFromTransferListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/gt/saveOrUpdateRecordToolUsages", method = RequestMethod.PUT)
    public BaseDTO saveOrUpdateRecordToolUsages(@RequestBody SaveUpdateRecordToolUsagesRequestDTO request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtRecordToolUsage233"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.saveOrUpdateRecordToolUsages(request);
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

    @RequestMapping(value = "/gt/getTransactionInByEmployeeList", method = RequestMethod.PUT)
    public GetTransactionInByEmployeeListResponseDTO getTransactionInByEmployeeList(@RequestBody GetTransactionInByEmployeeListRequestDTO request){
        GetTransactionInByEmployeeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmCheckInEmp233", "GTfrmCheckInSupplier233", "GTfrmCheckInSupplier233", "GTfrmTransferInEmp233",
                "GTfrmCheckOutCustomer233", "GTfrmCheckOutEmp233", "GTfrmCheckOutSupplier233", "GTfrmTransferOutEmp233"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.getTransactionInByEmployeeList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e){
            logger.error(e.getMessage(), e);
            response = new GetTransactionInByEmployeeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/gt/getTransactionInFromCustomerList", method = RequestMethod.PUT)
    public GetTransactionInFromCustomerListResponseDTO getTransactionInFromCustomerList(@RequestBody GetTransactionInFromCustomerListRequestDTO request){
        GetTransactionInFromCustomerListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmCheckInEmp233", "GTfrmCheckInSupplier233", "GTfrmCheckInSupplier233", "GTfrmTransferInEmp233",
                "GTfrmCheckOutCustomer233", "GTfrmCheckOutEmp233", "GTfrmCheckOutSupplier233", "GTfrmTransferOutEmp233"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.getTransactionInFromCustomerList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetTransactionInFromCustomerListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/gt/getGageRrAnalysisQueryResult", method = RequestMethod.PUT)
    public GageRRAnalysisQueryResonseDTO getGageRRAnalysisQueryResult(@RequestBody GageRRAnalysisQueryRequestDTO request){
        GageRRAnalysisQueryResonseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGageRRAnalysis231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.getGageRRAnalysisQueryResult(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GageRRAnalysisQueryResonseDTO();
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "gt/getGageRrDetailsResults", method = RequestMethod.PUT)
    public GageRRDetailsResponseDTO getGageRrDetailsResults(@RequestBody GageRRDetailsRequestDTO request){
        GageRRDetailsResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGageRRAnalysis231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.getGageRrDetailsResults(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GageRRDetailsResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/gt/getGtToolUse", method = RequestMethod.PUT)
    public GetGtToolUseResponseDTO getGtToolUse(@RequestBody GtToolUseRequestDTO request){
        GetGtToolUseResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtIssuedToUpdate233"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.getGtToolUse(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetGtToolUseResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "gt/saveGtIssuedToUpdate", method = RequestMethod.PUT)
    public SaveGtIssuedToUpdateResponseDTO saveGtIssuedToUpdate(@RequestBody SaveGtIssuedToUpdateRequestDTO request){
        SaveGtIssuedToUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtIssuedToUpdate233"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.saveGtIssuedToUpdate(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveGtIssuedToUpdateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "gt/getGtCalibrationRecord", method = RequestMethod.PUT)
    public GtProcCalibResultsResponseDTO getGtCalibrationRecord(@RequestBody GtProcCalibPmResultsRequestDTO request){
        GtProcCalibResultsResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGTCalibration231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.getGtCalibrationRecord(request, null, false);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtProcCalibResultsResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "gt/getGtStdToolsUsed", method = RequestMethod.PUT)
    public StandardToolUsedResponseList getGtStdToolsUsed(@RequestBody GtProcCalibPmResultsRequestDTO request){
        StandardToolUsedResponseList response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGTCalibration231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.getGtStdToolsUsed(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new StandardToolUsedResponseList();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "gt/getGtStdToolsUsedHistoryList", method = RequestMethod.PUT)
    public StandardToolUsedHistoryResponseDTO getGtStdToolsUsedHistoryList(@RequestBody GtProcCalibPmResultsRequestDTO request){
        StandardToolUsedHistoryResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGTCalibration231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.getGtStdToolsUsedHistoryList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new StandardToolUsedHistoryResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "gt/saveUpdateDeleteCalibStdTools", method = RequestMethod.PUT)
    public GtCalibStdToolSaveUpdateRequestDTO getGtStdToolsUsedHistoryList(@RequestBody GtCalibStdToolSaveUpdateRequestDTO request){
        GtCalibStdToolSaveUpdateRequestDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGTCalibration231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.saveUpdateDeleteCalibStdTools(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtCalibStdToolSaveUpdateRequestDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "gt/updateGtCalibResultRecord", method = RequestMethod.PUT)
    public GtProcCalibResultsResponseDTO updateGtCalibResultRecord(@RequestBody GtUpdateCaliResultsRequestDTO request){
        GtProcCalibResultsResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGTCalibration231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.updateGtCalibResultRecord(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtProcCalibResultsResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "gt/saveUpdateGtProcess", method = RequestMethod.PUT)
    public GtProcessResponseDTO saveUpdateGtProcess(@RequestBody SaveUpdateGtProcessRequestDTO request){
        GtProcessResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGTCalibration231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.saveUpdateGtProcess(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtProcessResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
        
    @RequestMapping(value = "/gt/reverseCalibrationRecord", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO reverseCalibrationRecord(@RequestBody GtReverseRequestDTO aRequest) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGTCalibration231"};
        try {
//            if (aRequest != null && aRequest.validate()) {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = gageAndToolService.reverseCalibrationRecord(aRequest);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
//            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "gt/gtProcessDeleteCritRow", method = RequestMethod.PUT)
    public GtProcessResponseDTO gtProcessDeleteCritRow(@RequestBody DeleteGtProcessRowRequestDTO req) {
        GtProcessResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGTCalibration231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = gageAndToolService.gtProcessDeleteCritRow(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new GtProcessResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    // RECONCILIATION: Validate GT Process selections against current query criteria
    @Loggable
    @RequestMapping(value = "gt/validateSelections", method = RequestMethod.PUT)
    public @ResponseBody GtProcessSelectionValidationResponseDTO validateSelections(@RequestBody GtProcessSelectionValidationRequestDTO request) {
        GtProcessSelectionValidationResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGTCalibration231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.validateGtProcessSelections(request);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtProcessSelectionValidationResponseDTO();
            response.setMessage("Service failed due to unexpected exception: " + e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "gt/getGtPmSchedulingList", method = RequestMethod.PUT)
    public GtPrevMaintSchedulingResponseDTO getGtPmSchedulingList(@RequestBody GtProcCalibPmResultsRequestDTO request){
        GtPrevMaintSchedulingResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGTCalibration231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.getGtPmSchedulingList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtPrevMaintSchedulingResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "gt/saveGtRRValues", method = RequestMethod.PUT)
    public GtRRValuesDTO saveGtRRValues(@RequestBody GtRRValuesDTO request) {
        GtRRValuesDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGageRRAnalysis231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.saveGtRRValues(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtRRValuesDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "gt/deleteGtRrRecord", method = RequestMethod.PUT)
    public SuccessDTO deleteGtRrRecord(@RequestBody GageRRDetailsRequestDTO request) {
        SuccessDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGageRRAnalysis231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.deleteGtRrRecord(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new SuccessDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "gt/getGtMasterRecord", method = RequestMethod.PUT)
    public GtMasterResponseDTO getGtMasterRecord(@RequestBody GtMasterRequestDTO request) {
        GtMasterResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtMassInventoryUpdate233", "GTfrmGtRepair233", "GTfrmGtHistInUseRpt245", "GTfrmGtIssuedToUpdate233", "NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.getGtMasterRecord(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new GtMasterResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "gt/getGtCalResultList", method = RequestMethod.PUT)
    public GtCalResultResponseDTO getGtCalResultList(@RequestBody GtCalResultRequestDTO request) {
        GtCalResultResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGTCalibration231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.getGtCalResultList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new GtCalResultResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "gt/getGtResultToolUsage", method = RequestMethod.PUT)
    public GtResultToolUsageResponseDTO getGtResultToolUsage(@RequestBody GtResultToolUsageRequestDTO request){
        GtResultToolUsageResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (request != null && request.validate()) {
                response = gageAndToolService.getGtResultToolUsage(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtResultToolUsageResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/GTInspection/saveTool", method = RequestMethod.PUT)
    public GtToolUsageSaveResponseDTO ipSaveTool(@RequestBody GtToolUsageDTO req) {
        GtToolUsageSaveResponseDTO resp = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                resp = gageAndToolService.saveTool(req);
            }
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            resp = new GtToolUsageSaveResponseDTO();
            resp.setMessage(th.getMessage());
            resp.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return resp;
    }

    @RequestMapping(value = "/GTInspection/saveToolList", method = RequestMethod.PUT)
    public GtAssetUsageListResponseDTO gtSaveToolList(@RequestBody GtAssetUsageListSaveDeleteRequestDTO req) {
        GtAssetUsageListResponseDTO resp = null;
        //this end-point is being called from generic component crit-asset-usage-entry
        try {
            if (req != null) {
                    resp = gageAndToolService.saveAssetList(req);
            }
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            resp = new GtAssetUsageListResponseDTO();
            resp.setMessage(th.getMessage());
            resp.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return resp;
    }

    @RequestMapping(value = "/GTInspection/deleteToolList", method = RequestMethod.PUT)
    public BaseDTO gtDeleteToolList(@RequestBody GtAssetUsageListSaveDeleteRequestDTO req) {
        BaseDTO resp = new BaseDTO();
        //this end-point is being called from generic component crit-asset-usage-entry
        try {
            if (req != null) {
                gageAndToolService.deleteToolList(req);
            }
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            resp.setMessage(th.getMessage());
            resp.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return resp;
    }

    @RequestMapping(value = "gt/assetsRecordedHistList", method = RequestMethod.PUT)
    public GtResultToolUsageHistResponseDTO getGtAssteRecordedHistList(@RequestBody GtResultToolUsageHistRequestDTO req) {
        GtResultToolUsageHistResponseDTO response = null;
        //this end-point is being called from generic component crit-asset-usage-entry
        try {
            if(req != null) {
                response = gageAndToolService.getGtAssteRecordedHistList(req);
            }
        } catch (Throwable e) {
            response = new GtResultToolUsageHistResponseDTO();
            logger.error(e.getMessage(), e);
            String message = org.apache.commons.lang3.StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "gt/getGtPreviewCrit", method = RequestMethod.PUT)
    public GtPreviewCritResponseDTO getGtPreviewCrit(@RequestBody GtPreviewCritRequestDTO request){
        GtPreviewCritResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (request != null && request.validate()) {
                response = gageAndToolService.getGtPreviewCrit(request);
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtPreviewCritResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "gt/getToolFamilyList", method = RequestMethod.PUT)
    public GtToolFamilyListResponseDTO getToolFamilyList(@RequestBody GtToolFamilyRequestDTO request){
        GtToolFamilyListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtType475"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.getToolFamilyList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtToolFamilyListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "gt/getGtCriteriaReqToolList", method = RequestMethod.PUT)
    public GtCriteriaReqToolListResponseDTO getGtCriteriaReqToolList(@RequestBody GtCriteriaReqToolListRequestDTO request){
        GtCriteriaReqToolListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtCommCrit477", "GTfrmGtCalCrit477"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.getGtCriteriaReqToolList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GtCriteriaReqToolListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/gt/checkOutTransactionOutByEmployee", method = RequestMethod.PUT)
    public GtTransactionOutByEmployeeResponseDTO checkOutByEmployee(@RequestBody SaveGtTransactionOutRequestDTO request, HttpServletRequest req){
        GtTransactionOutByEmployeeResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmCheckOutCustomer233", "GTfrmCheckOutEmp233", "GTfrmCheckOutSupplier233", "GTfrmTransferOutEmp233"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.checkOutTransactionByEmployee(request, req.getRemoteHost());
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e){
            logger.error(e.getMessage(), e);
            response = new GtTransactionOutByEmployeeResponseDTO();
            response.setMessage("ERROR_ENCOUNTERED");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/gt/checkOutTransactionOutToSupplier", method = RequestMethod.PUT)
    public GtTransactionOutToSupResponseDTO checkOutToSupplier(@RequestBody SaveGtTransactionOutRequestDTO request, HttpServletRequest req){
        GtTransactionOutToSupResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmCheckOutCustomer233", "GTfrmCheckOutEmp233", "GTfrmCheckOutSupplier233", "GTfrmTransferOutEmp233"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.checkOutTransactionToSupplier(request, req.getRemoteHost());
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e){
            logger.error(e.getMessage(), e);
            response = new GtTransactionOutToSupResponseDTO();
            response.setMessage("ERROR_ENCOUNTERED");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/gt/checkOutTransactionOutToCustomer", method = RequestMethod.PUT)
    public GtTransactionOutToCustResponseDTO checkOutToCustomer(@RequestBody SaveGtTransactionOutRequestDTO request, HttpServletRequest req){
        GtTransactionOutToCustResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmCheckOutCustomer233", "GTfrmCheckOutEmp233", "GTfrmCheckOutSupplier233", "GTfrmTransferOutEmp233"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.checkOutTransactionToCustomer(request, req.getRemoteHost());
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e){
            logger.error(e.getMessage(), e);
            response = new GtTransactionOutToCustResponseDTO();
            response.setMessage("ERROR_ENCOUNTERED");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/gt/checkOutTransactionOutToTransfer", method = RequestMethod.PUT)
    public GtTransactionOutToTransResponseDTO checkOutToTransfer(@RequestBody SaveGtTransactionOutRequestDTO request, HttpServletRequest req){
        GtTransactionOutToTransResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmCheckOutCustomer233", "GTfrmCheckOutEmp233", "GTfrmCheckOutSupplier233", "GTfrmTransferOutEmp233"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.checkOutTransactionToTransfer(request, req.getRemoteHost());
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e){
            logger.error(e.getMessage(), e);
            response = new GtTransactionOutToTransResponseDTO();
            response.setMessage("ERROR_ENCOUNTERED");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/gt/getDateOfExpectedReturnForCheckOut", method = RequestMethod.PUT)
    public DateOfExpectedReturnForGtCheckOutResponseDTO getDateOfExpectedReturnForCheckOut(@RequestBody DateOfExpectedReturnForGtCheckOutRequestDTO request){
        DateOfExpectedReturnForGtCheckOutResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmCheckOutCustomer233", "GTfrmCheckOutEmp233", "GTfrmCheckOutSupplier233", "GTfrmTransferOutEmp233"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.getDateOfExpectedReturnForCheckOut(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e){
            logger.error(e.getMessage(), e);
            response = new DateOfExpectedReturnForGtCheckOutResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/gt/gtCalibrationSchedule", consumes = APPLICATION_FORM_URLENCODED_VALUE, method = RequestMethod.POST)
    public ResponseEntity<byte[]> gtCalibrationSchedule(@ModelAttribute GtCalibrationScheduleDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtCalibSchedRpt239"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {

                    ReportResponseDTO attachment = gtReportService.generateCalibrationSchedule(req);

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
    
    @RequestMapping(value = "/gt/gtAssetHistory", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> gtAssetHistory(@RequestBody GtAssetHistoryDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtHistInUseRpt245"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {

                    ReportResponseDTO attachment = gtReportService.generateAssetHistory(req);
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
            //response.setMessage("Service failed due to unexpected exception.");

        }
        return response;
    }
    
    @RequestMapping(value = "/gt/gtCertificationLetter", consumes = APPLICATION_FORM_URLENCODED_VALUE, method = RequestMethod.POST)
    public ResponseEntity<byte[]> gtCertificationLetter(@ModelAttribute GtCertificationLetterDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGTCalibCertLetter239", "GTfrmGTCalibration231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {

                    ReportResponseDTO attachment = gtReportService.generateCertificationLetter(req);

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
    
    @RequestMapping(value = "/gt/gtPmSchedule", consumes = APPLICATION_FORM_URLENCODED_VALUE, method = RequestMethod.POST)
    public ResponseEntity<byte[]> gtPmSchedule(@ModelAttribute GtPmScheduleDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtPmSchedRpt239"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {

                    ReportResponseDTO attachment = gtReportService.gtPmSchedule(req);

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
    
    @RequestMapping(value = "/gt/getCalRecord", method = RequestMethod.PUT)
    public GetCalRecordResponseDTO getCalRecord(@RequestBody GetCalRecordRequestDTO request){
        GetCalRecordResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGTCalibCertLetter239", "GTfrmGTCalibration231"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.getCalRecord(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetCalRecordResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/gt/getLabel", consumes = APPLICATION_FORM_URLENCODED_VALUE, method = RequestMethod.POST)
    public ResponseEntity<byte[]> downloadLabel(@ModelAttribute GtCalResultRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGTCalibration231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {

                    ReportResponseDTO attachment = gtReportService.generateGtLabel(req);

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
    
    @RequestMapping(value = "/gt/downloadTransactionOutCSV", method = RequestMethod.POST)
    public ResponseEntity<byte[]> csvTransactionOutCsvGenerate(@ModelAttribute("data") byte[] data) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtMaintBase231", "GTfrmCheckOutCustomer233", "GTfrmCheckOutEmp233", "GTfrmCheckOutSupplier233", "GTfrmTransferOutEmp233"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                GtTransactionOutCvsDTO request = new ObjectMapper().readValue(data, GtTransactionOutCvsDTO.class);
                String fileName = System.getProperty("user.home") + request.getToolNum() + ".csv";
                ReportResponseDTO attachment = gageAndToolService.csvTransactionOutCsvGenerate(fileName, request);
                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                String filename = attachment.getFilename();
                headers.setContentDispositionFormData("attachment", filename);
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
    
//    @RequestMapping(value = "/gt/downloadTransactionOutPDF", consumes = APPLICATION_FORM_URLENCODED_VALUE, method = RequestMethod.POST)
//    public ResponseEntity<byte[]> downloadTransactionOutPdf(@ModelAttribute GtTransactionOutCvsDTO req) {
    @RequestMapping(value = "/gt/downloadTransactionOutPDF", method = RequestMethod.POST)
    public ResponseEntity<byte[]> downloadTransactionOutPdf(@ModelAttribute("data") byte[] data) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtMaintBase231", "GTfrmCheckOutCustomer233", "GTfrmCheckOutEmp233", "GTfrmCheckOutSupplier233", "GTfrmTransferOutEmp233"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                GtTransactionOutCvsDTO request = new ObjectMapper().readValue(data, GtTransactionOutCvsDTO.class);
                ReportResponseDTO attachment = gtReportService.downloadTransactionOutPdf(request);

                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                String filename = attachment.getFilename();
                headers.setContentDispositionFormData("attachment", filename);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }

        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            //response.setMessage("Service failed due to unexpected exception.");

        }
        return response;
    }
    
    @RequestMapping(value = "/gt/saveOrUpdateCopyWizardGtmasterRecords", method = RequestMethod.PUT)
    public CopyWizardGtmasterRecordsSaveResponseDTO saveOrupdateCopyWizardGtmasterRecords(@RequestBody CopyWizardGtmasterRecordsSaveRequestDTO request) {
        CopyWizardGtmasterRecordsSaveResponseDTO response = new CopyWizardGtmasterRecordsSaveResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtMaintBase231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request.validate()) {
                    List<GtMasterResponseDTO> responseList = new ArrayList<>();
                    for (GtMasterRequestDTO newRecord : request.getCopyWizardGtMasterRecordList()) {
                        responseList.add((gageAndToolService.saveOrUpdateGtMaster(newRecord)));
                    }
                    response.setResponseMessages(responseList);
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
    
     @RequestMapping(value = "/gt/getGtMasterReport", consumes = APPLICATION_FORM_URLENCODED_VALUE, method = RequestMethod.POST)
    public ResponseEntity<byte[]> getGtMasterReport(@ModelAttribute GtMasterReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;
         Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
         String[] menuAccessMapValues = {"GTfrmGtMaintBase231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {

                    ReportResponseDTO attachment = gtReportService.generateGtMasterReport(req);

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

        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            //response.setMessage("Service failed due to unexpected exception.");

        }
         return response;
    }
    
    @RequestMapping(value = "/gt/getGtProcessReport", consumes = APPLICATION_FORM_URLENCODED_VALUE, method = RequestMethod.POST)
    public ResponseEntity<byte[]> getGtProcessReport(@ModelAttribute GtProcessReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGTCalibration231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {

                    ReportResponseDTO attachment = gtReportService.generateGtProcessReport(req);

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

        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            //response.setMessage("Service failed due to unexpected exception.");

        }
        return response;
    }
    
    @RequestMapping(value = "/gt/getGtRRAnalysisReport", consumes = APPLICATION_FORM_URLENCODED_VALUE, method = RequestMethod.POST)
    public ResponseEntity<byte[]> getGtRRAnalysisReport(@ModelAttribute GtRRAnalysisReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGageRRAnalysis231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {

                    ReportResponseDTO attachment = gtReportService.generateGtRRAnalysisReport(req);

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

        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            //response.setMessage("Service failed due to unexpected exception.");

        }
        return response;
    }

    @RequestMapping(value = "/gt/gtInactiveTools", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadGtInactiveToolsReport(@RequestBody GtInactiveToolsRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtInactiveToolsRpt245"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                ReportResponseDTO attachment = gtReportService.generateInactiveToolsReport(req);
                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                ContentDisposition contentDisposition = ContentDisposition.builder("inline")
                        .filename(attachment.getFilename())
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
    
    @RequestMapping(value = "/gt/generateOverdueAssetsReport", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadGtOverdueAssetsReport(@RequestBody GtOverdueAssetsReportRequestDTO request) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtOverdueToolsRpt245"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request.validate()) {
                    ReportResponseDTO attachment = gtReportService.generateGtOverdueAssetsReport(request);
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
        } catch (Exception e) {
            logger.error("Error in OverdueAssets Report generation: " + e.getCause().getMessage());
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/gt/gtCalibrationHistory", consumes = APPLICATION_FORM_URLENCODED_VALUE, method = RequestMethod.POST)
    public ResponseEntity<byte[]> gtCalibrationHistory(@ModelAttribute GtCalibrationHistoryRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtCalibHistRpt239"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {

                    ReportResponseDTO attachment = gtReportService.generateCalibrationHistory(req);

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
    
    @RequestMapping(value = "/gt/gtReprintReceipts", consumes = APPLICATION_FORM_URLENCODED_VALUE, method = RequestMethod.POST)
    public ResponseEntity<byte[]> gtReprintReceipts(@ModelAttribute GtReprintReceiptsRequestDTO request) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmReprintRpt245"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request.validate()) {
                    ReportResponseDTO attachment = gtReportService.gtReprintReceipts(request);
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
        }
        return response;
    }
    
    @RequestMapping(value = "/gt/generatePmHistoryReport", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadGtPmHistoryReport(@RequestBody GtPmHistoryReportRequestDTO request) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtPmHistRpt239"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request.validate()) {
                    ReportResponseDTO attachment = gtReportService.generateGtPmHistoryReport(request);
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
        } catch (Exception e) {
            logger.error("Error in PmHistory Report generation: " + e.getMessage());
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/gt/generateAssetsCurrInUseReport", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadGtToolCurrentlyInUseReport(@RequestBody GtToolCurrentlyInUseReportRequestDTO request) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtCurrInUseRpt245"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request.validate()) {
                    ReportResponseDTO attachment = gtReportService.gennerateGtToolCurrentlyInUseReport(request);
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
        } catch (Exception e) {
            logger.error("Error in Assets Currently In Use Report generation: " + e.getMessage());
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/gt/unlockGtMaster", method = RequestMethod.PUT)
    public @ResponseBody
    RecordLockingResponseDTO unlockGtMaster(@RequestBody RecordLockingRequestDTO aRequest) {
        RecordLockingResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtMaintBase231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    return recordLockingService.unLockRecordWithValue(0, "GT", aRequest.getLoginId(), aRequest.getLockValue(), aRequest.getBusinessUnit());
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

    @RequestMapping(value = "/gt/lockGtMaster", method = RequestMethod.PUT)
    public @ResponseBody
    RecordLockingResponseDTO lockGtMaster(@RequestBody RecordLockingRequestDTO aRequest) {
        RecordLockingResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtMaintBase231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = recordLockingService.lockRecordWithValue(0, "GT", aRequest.getLoginId(), aRequest.getLockValue(), aRequest.getBusinessUnit(), false);
                    if (response.isSuccess()) {
                        pushNotificationService.publish("GT" + aRequest.getLockValue() + aRequest.getBusinessUnit(), response.getLockStatus());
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

    @RequestMapping(value = "/gt/getToolForLabelPrinting", method = RequestMethod.PUT)
    public @ResponseBody GetToolsForLabelResponseDTO getToolForLabelPrinting(@RequestBody GetToolsForLabelRequestDTO request) {
        GetToolsForLabelResponseDTO response = new GetToolsForLabelResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmCheckOutCustomer233", "GTfrmCheckOutEmp233", "GTfrmCheckOutSupplier233", "GTfrmTransferOutEmp233"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = gageAndToolService.getToolForLabelPrinting(request);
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

    @RequestMapping(value = "/gt/createMultipleGtCriteriaFromCopyWiz", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO createMultipleGtCriteriaFromCopyWiz(@RequestBody CopyGtCalCritsRequestDTO request) {
        BaseDTO response = new BaseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtCalCrit477"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = gageAndToolService.createGtCalSpecCritFromCopyWiz(request);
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

    @RequestMapping(value = "/gt/existingCriteriaList", method = RequestMethod.PUT)
    public @ResponseBody ExistingCriteriaResponseDTO existingCriteriaList(@RequestBody ExistingCriteriaRequestDTO request) {
        ExistingCriteriaResponseDTO response = new ExistingCriteriaResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtCalCrit477"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = gageAndToolService.getExistingCriteriaList(request);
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

    @RequestMapping(value = "/gt/validateGtCritsFromCopyWiz", method = RequestMethod.PUT)
    public @ResponseBody CopyGtCalCritsRequestDTO validateGtCritsFromCopyWiz(@RequestBody CopyGtCalCritsRequestDTO request) {
        CopyGtCalCritsRequestDTO response = new CopyGtCalCritsRequestDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtCalCrit477"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = gageAndToolService.validateGtSpecCritList(request);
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

    @RequestMapping(value = "cm/saveOrUpdateAssetTransaction", method = RequestMethod.PUT)
    public @ResponseBody GtTransSaveResponseDTO saveOrUpdateAssetTransaction(@RequestBody GtTransSaveRequestDTO request) {
        GtTransSaveResponseDTO response = new GtTransSaveResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmViewToolGTTransactions233"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.saveOrUpdateAssetTransaction(request);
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

    @RequestMapping(value = "/gt/validateGtMaster", method = RequestMethod.PUT)
    public GtMasterResponseDTO validateGtMaster(@RequestBody GtMasterRequestDTO request) {
        GtMasterResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGtMaintBase231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = gageAndToolService.validateGtMaster(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtMasterResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/gt/downloadGtCalCSV", method = RequestMethod.POST)
    public ResponseEntity<byte[]> downloadGtCalCSV(@ModelAttribute("data") byte[] data) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmGTCalibration231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                GtCalCSVGenerateRequestDTO request = new ObjectMapper().readValue(data, GtCalCSVGenerateRequestDTO.class);
                String fileName = System.getProperty("user.home") + "/gt_cal.csv";
                ReportResponseDTO attachment = gageAndToolService.generateGtCalCsv(fileName, request);
                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                String filename = attachment.getFilename();
                headers.setContentDispositionFormData("attachment", filename);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }

        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }

    @RequestMapping(value = "gt/getConsumableItemList", method = RequestMethod.PUT)
    public GtConsumablesListResponseDTO getConsumableItemList(@RequestBody GtConsumablesListRequestDTO request) {
        GtConsumablesListResponseDTO response = new GtConsumablesListResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmConsumableItem1150"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.getConsumableItemList(request);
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

    @RequestMapping(value = "gt/saveOrUpdateConsumableItem", method = RequestMethod.PUT)
    public GtConsumablesSaveUpdateResponseDTO saveOrUpdateConsumableItem(@RequestBody GtConsumablesSaveUpdateRequestDTO request) {
        GtConsumablesSaveUpdateResponseDTO response = new GtConsumablesSaveUpdateResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmConsumableItem1150"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.saveOrUpdateConsumableItem(request);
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

    @RequestMapping(value = "gt/getConsumableInventoryList", method = RequestMethod.PUT)
    public GtInventoryListResponseDTO getConsumableInventoryList(@RequestBody GtInventoryListRequestDTO request) {
        GtInventoryListResponseDTO response = new GtInventoryListResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmConsumableInventory1150", "GTfrmConsumableTransaction1156"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.getConsumableInventoryList(request);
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

    @RequestMapping(value = "gt/saveOrUpdateConsumableInventory", method = RequestMethod.PUT)
    public GtInventorySaveUpdateResponseDTO saveOrUpdateConsumableInventory(@RequestBody GtInventorySaveUpdateRequestDTO request) {
        GtInventorySaveUpdateResponseDTO response = new GtInventorySaveUpdateResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmConsumableInventory1150", "GTfrmConsumableTransaction1156"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.saveOrUpdateConsumableInventory(request);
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

    @RequestMapping(value = "gt/getViewConsumableTransactionsList", method = RequestMethod.PUT)
    public GtInventoryTransListResponseDTO getViewConsumableTransactionsList(@RequestBody GtInventoryTransListRequestDTO request) {
        GtInventoryTransListResponseDTO response = new GtInventoryTransListResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmViewConsumableTransactions1150"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.getViewConsumableTransactionsList(request);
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

    @RequestMapping(value = "gt/checkOutConsumableTransaction", method = RequestMethod.PUT)
    public ConsumableTransactionResponseDTO checkOutConsumableTransaction(@RequestBody ConsumableTransactionRequestDTO request) {
        ConsumableTransactionResponseDTO response = new ConsumableTransactionResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmConsumableTransaction1156"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.checkOutConsumableTransaction(request);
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

    @RequestMapping(value = "gt/checkInConsumableTransaction", method = RequestMethod.PUT)
    public ConsumableTransactionResponseDTO checkInConsumableTransaction(@RequestBody ConsumableTransactionRequestDTO request) {
        ConsumableTransactionResponseDTO response = new ConsumableTransactionResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmConsumableTransaction1156"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = gageAndToolService.checkInConsumableTransaction(request);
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

    @RequestMapping(value = "gt/reorderPointReport", consumes = APPLICATION_FORM_URLENCODED_VALUE, method = RequestMethod.POST)
    public ResponseEntity<byte[]> reorderPointReport(@ModelAttribute GtReorderPointReportDTO request) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmReorderPoint1156"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request.validate()) {
                    ReportResponseDTO attachment = gtReportService.reorderPointReport(request);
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
        }
        return response;
    }
}
