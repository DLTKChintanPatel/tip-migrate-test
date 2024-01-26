// LINT_TAG 392B182EA3E5AFC4D94AA21718B99DC8F1A5599CBB67A876580D5A358B7757DA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GTransactionAuditDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.ToolDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GTransactionAudit;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GtIntervalResult;
import com.tiptech.tipqadatamodel.domain.GtLocation;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.GtPreventMaintenance;
import com.tiptech.tipqadatamodel.domain.GtStatus;
import com.tiptech.tipqadatamodel.domain.GtToolCriticality;
import com.tiptech.tipqadatamodel.domain.GtToolUse;
import com.tiptech.tipqadatamodel.domain.GtType;
import com.tiptech.tipqadatamodel.domain.IpResult;
import com.tiptech.tipqadatamodel.dto.IpToolUsageDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.AssetRequestDTO;
import com.tiptech.tipqaservices.dto.AssetResponseDTO;
import com.tiptech.tipqaservices.dto.AssetSaveRequestDTO;
import com.tiptech.tipqaservices.dto.AssetSaveRequestListDTO;
import com.tiptech.tipqaservices.dto.AssetSaveResponseDTO;
import java.util.Date;
import org.springframework.beans.factory.annotation.Autowired;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.EnumTypes.ASSET_TRANSACTION_TYPE;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import com.tiptech.tipqaservices.dto.AssetUsageIpCriteriaResponseDTO;
import com.tiptech.tipqaservices.dto.AssetUsageIpCriteriaResponseListDTO;
import com.tiptech.tipqaservices.dto.AssetUsageIpSnRequestDTO;
import com.tiptech.tipqaservices.dto.AssetUsageIpSnResponseDTO;
import com.tiptech.tipqaservices.dto.AssetUsageIpSnResponseListDTO;
import com.tiptech.tipqaservices.dto.AssetUsageSaveRequestListDTO;
import com.tiptech.tipqaservices.dto.GtStatusRequestDTO;
import com.tiptech.tipqaservices.dto.GtStatusResponseDTO;
import com.tiptech.tipqaservices.dto.GtStatusResponseListDTO;
import com.tiptech.tipqaservices.dto.GtToolCriticalityRequestDTO;
import com.tiptech.tipqaservices.dto.GtToolCriticalityResponseDTO;
import com.tiptech.tipqaservices.dto.GtToolCriticalityResponseListDTO;
import com.tiptech.tipqaservices.dto.IpToolUsageRequestDTO;
import com.tiptech.tipqaservices.dto.RecordToolUsageRequestDTO;
import com.tiptech.tipqaservices.dto.RecordToolUsageResponseDTO;
import com.tiptech.tipqaservices.dto.StockRoomLocationRequestDTO;
import com.tiptech.tipqaservices.dto.StockRoomLocationResponseDTO;
import com.tiptech.tipqaservices.dto.StockRoomLocationResponseListDTO;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationResponseDTO;
import com.tiptech.tipqaservices.dto.WorkOrderOperationResponseListDTO;
import com.tiptech.tipqaservices.util.NextDateInRange;
import java.net.InetAddress;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import static java.util.Objects.isNull;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author mob
 */
@Service(value = "AssetManagementService")
@Scope("singleton")
public class AssetManagementService {

    @Autowired
    private ToolDAO toolDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private NextDateInRange nextDateInRange;

    @Autowired
    private ValidationService validationService;

    @Autowired
    private UserService userService;

    @Autowired
    private WorkOrderDAO workOrderDAO;

    @Autowired
    private ToolUsageService toolUsageService;

    @Autowired
    private MemoService memoService;

    @Autowired
    private InspectionDAO inspectionDAO;

    @Autowired
    private GTransactionAuditDAO gTransactionAuditDAO;

    @Autowired
    private IpToolUsageService ipToolUsageService;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    /**
     *
     * @param req AssetRequestDTO
     * @return an asset by supplying the Tool Number and Business Unit.
     * @throws java.lang.InstantiationException
     * @throws java.lang.IllegalAccessException
     * @throws java.sql.SQLException
     *
     */
    final static Logger logger = LogManager.getLogger(AssetManagementService.class);

    public AssetResponseDTO getAsset(AssetRequestDTO req) throws InstantiationException, IllegalAccessException, SQLException, Exception {
        AssetResponseDTO resp = new AssetResponseDTO();
        String validationResult = "";
        boolean doContinue = true;
        GtMaster tool = toolDAO.getGtMaster(req.getToolNum(), req.getBusinessUnit(), null, null);
        Date currentDate = dateUtils.getCurrentUTCDate();
        if (isNull(tool)) {
            validationResult = String.format("Tool number %s doesn't exist in GT Master.", req.getToolNum());
            doContinue = false;
        } else {
            if (tool.getCalDueDate() != null && currentDate.after(tool.getCalDueDate())) {
                validationResult = String.format("Calibration on tool %s is due. Cannot Check Out/Record Tool Usage.", req.getToolNum());
            }
            if (isNullorEmpty(validationResult)) {
                validationResult = validationService.validateAsset(req, tool);
                if(!isNullorEmpty(validationResult)){
                    doContinue = false;
                }  
            }
            if (doContinue) {
                resp.setToolNum(tool.getToolNum());
                resp.setToolNumDesc(tool.getToolNumDesc());
                resp.setCalDueDate(tool.getCalDueDate());
                resp.setGtStatusCode(tool.getGtStatusCode());
                resp.setGtype(tool.getGtype());
                resp.setStockRoom(tool.getStockRoom());
                resp.setToolCriticalityCode(tool.getToolCriticalityCode());
                resp.setPriority(tool.getPriority());
                resp.setStockRoomLocation(tool.getLocation());
                resp.setLocationCode(tool.getLocationCode());
            }
        }

        if (!validationResult.isEmpty()) {
            if(doContinue){
                resp.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            }
            resp.setMessage(validationResult);
        }

        return resp;
    }
    
//    public Map<String, String> getAssetForWebGtCheckout(AssetRequestDTO req) throws InstantiationException, IllegalAccessException, SQLException, Exception {
//        AssetResponseDTO resp = new AssetResponseDTO();
//        Map<String, String> fails = new HashMap();
//        ResultAndMessage resultPair;
//        ValidationType validation;
//        String validationResult;
//        boolean doContinue = true;
//        GtMaster tool = toolDAO.getGtMaster(req.getToolNum(), req.getBusinessUnit(), null, null);
//        Date currentDate = new Date();
//        if (isNull(tool)) {
//            validationResult = String.format("Tool number %s doesn't exist in GT Master.", req.getToolNum());
//            doContinue = false;
//            validation = ValidationType.fromString("V");
//            resultPair = new ResultAndMessage();
//            resultPair.isSuccessful = false;
//            if (gageAndToolService.addThisFailure(resultPair, validation, false)) {
//                fails.put(validationResult, validation.getText());
//            }
//        } else {
//            if (tool.getCalDueDate() != null && currentDate.after(tool.getCalDueDate())) {
//                validationResult = String.format("Calibration on tool %s is due. Cannot Check Out/Record Tool Usage.", req.getToolNum());
//            }
//            if (isNullorEmpty(validationResult)) {
//                validationResult = validationService.validateAsset(req, tool);
//                if(!isNullorEmpty(validationResult)){
//                    doContinue = false;
//                }  
//            }
//            if (doContinue) {
//                resp.setToolNum(tool.getToolNum());
//                resp.setToolNumDesc(tool.getToolNumDesc());
//                resp.setCalDueDate(tool.getCalDueDate());
//                resp.setGtStatusCode(tool.getGtStatusCode());
//                resp.setGtype(tool.getGtype());
//                resp.setStockRoom(tool.getStockRoom());
//                resp.setToolCriticalityCode(tool.getToolCriticalityCode());
//                resp.setPriority(tool.getPriority());
//                resp.setStockRoomLocation(tool.getLocation());
//                resp.setLocationCode(tool.getLocationCode());
//            }
//        }
//
//        if (!validationResult.isEmpty()) {
//            if(doContinue){
//                resp.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
//            }
//            resp.setMessage(validationResult);
//        }
//
//        return resp;
//    }

    /**
     * for each asset in the AssetSaveRequestListDTO, call updateAsset
     *
     * @param req
     * @return
     * @throws java.lang.Exception
     */
    public AssetSaveResponseDTO updateAssetLocations(AssetSaveRequestListDTO req) throws Exception {
        AssetSaveResponseDTO assetSave = new AssetSaveResponseDTO();

        if (req != null) {
            for (AssetSaveRequestDTO asset : req.getSaveRequests()) {
                boolean isNewTool = false;
                String currentToolStatus = asset.getGtStatusCode();
                if (("NEW").equals(currentToolStatus)) {
                    isNewTool = true;
                }
                if (!isNewTool) {
                    asset.setGtStatusCode("IE");
                    checkInAsset(asset);
                }
                /**
                 * We should not be changing the tool status when the user just
                 * updates the location.
                 */
                asset.setGtStatusCode(currentToolStatus);
                UpdateAssetRecordsForUpdateLocationAction(asset);
            }

            /**
             * TODO!!! Set the result (Boolean flag and message) from an error
             * if any during save.
             */
            assetSave.setIsAssetUpdated(Boolean.TRUE);
        } else {
            assetSave.setIsAssetUpdated(Boolean.FALSE);
        }

        return assetSave;
    }

    /**
     * this method will updateRelation all the assets into
     * GT_TOOL_USE/GT_MASTER/GT_MASTER_HIST.
     *
     * @param req assetSaveRequests
     * @return
     * @throws java.lang.Exception
     */
    public AssetSaveResponseDTO checkOutAssets(AssetSaveRequestListDTO req) throws Exception {
        AssetSaveResponseDTO assetSave = new AssetSaveResponseDTO();
        for (AssetSaveRequestDTO asset : req.getSaveRequests()) {
            checkOutAsset(asset);
        }

        /**
         * TODO!!! Set the result (Boolean flag and message) from an error if
         * any during save.
         */
        assetSave.setIsAssetUpdated(Boolean.TRUE);

        return assetSave;
    }

    private void UpdateAssetRecordsForUpdateLocationAction(AssetSaveRequestDTO asset) throws Exception {
        GtMaster gtMaster = toolDAO.getGtMaster(asset.getToolNum(), asset.getBusinessUnit(), null, null);
        String toolType = gtMaster.getGtype();
        String stockRoom = gtMaster.getStockRoom();
        
        List<String> businessUnits = businessUnitService.getBusinessUnitList(asset.getBusinessUnit());
        GtType gtType = toolDAO.getGtType(gtMaster.getGtype(), businessUnits);
        
        if (isNullorEmpty(asset.getStockRoomLocation())) {
            asset.setStockRoomLocation(gtMaster.getLocation());
        }
        
        ASSET_TRANSACTION_TYPE assetTransactType = EnumTypes.ASSET_TRANSACTION_TYPE.CHECK_IN_EMPLOYEE;
        if (asset.getGtStatusCode() != null && asset.getGtStatusCode().startsWith("O")) {
            assetTransactType = EnumTypes.ASSET_TRANSACTION_TYPE.CHECK_OUT_EMPLOYEE;
        }
        
        insertOrUpdateGtToolUse(asset, toolType, stockRoom, assetTransactType);

        updateGtMaster(asset, toolType, stockRoom, EnumTypes.ASSET_TRANSACTION_TYPE.UPDATE_LOCATION_EMPLOYEE, gtType);
    }

    public AssetSaveResponseDTO checkInAssets(AssetSaveRequestListDTO req, String calledFrom, String remoteHost, String absPath, String sessionId) throws Exception {
        AssetSaveResponseDTO assetSave = new AssetSaveResponseDTO();
        String loginId;
        String businessUnit;
        
        loginId = req.getSaveRequests().get(0).getLoginId();
        businessUnit = req.getSaveRequests().get(0).getBusinessUnit();
        try {
            for (AssetSaveRequestDTO asset : req.getSaveRequests()) {
                checkInAsset(asset);
            }

            /**
             * TODO!!! Set the result (Boolean flag and message) from an error
             * if any during save.
             */
            assetSave.setIsAssetUpdated(Boolean.TRUE);
            if (assetSave.getIsAssetUpdated() && !isNullorEmpty(calledFrom) && "HANDHELD_ASSET".equals(calledFrom)) {
                GTransactionAudit gTransactionAuditObj = new GTransactionAudit();
                gTransactionAuditObj.setLoginId(loginId);
                gTransactionAuditObj.setApplicationId(EnumTypes.APPLICATION_ID.HANDHELD_ASSET.toString());
                gTransactionAuditObj.setBusinessUnit(businessUnit);
                gTransactionAuditObj.setTransactionType(EnumTypes.HANDHELD_ASSET_TRANSACTION_TYPE.TOOL_CHECK_IN.toString());
                gTransactionAuditObj.setTransactionQuantity(req.getSaveRequests().size());
                gTransactionAuditObj.setMachine(remoteHost);
                gTransactionAuditObj.setServerName(InetAddress.getLocalHost().getHostName());
                Boolean isInsertedInGTransactionAudit = gTransactionAuditDAO.insertIntoGTransactionAudit(gTransactionAuditObj);
                if (!isInsertedInGTransactionAudit) {
                    assetSave.setMessage("Entry in G Transaction Audit was failed.");
                }
            }
        } finally {
            if (calledFrom.equals(EnumTypes.APPLICATION_ID.HANDHELD_ASSET.toString())) {
                UserLoginRequestDTO obj = new UserLoginRequestDTO();
                obj.setLoginId(loginId);
                obj.setBusinessUnit(businessUnit);
                userService.logout(obj, remoteHost, absPath, EnumTypes.APPLICATION_ID.HANDHELD_ASSET.toString(), false, sessionId);
            }
        }
        return assetSave;
    }

    public GtStatusResponseListDTO getGtStatuses(GtStatusRequestDTO req) {
        GtStatusResponseListDTO response = new GtStatusResponseListDTO();
        GtStatusResponseDTO gtStatusDTO;
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GtStatus> gtStatuses = toolDAO.getGtStatuses(businessUnits);
        List<GtStatusResponseDTO> gtStatusListDTO = new ArrayList(gtStatuses.size());
        for (GtStatus gtStatus : gtStatuses) {
            gtStatusDTO = new GtStatusResponseDTO();
            PropertyHelper.copyProperties(gtStatus, gtStatusDTO);
            gtStatusDTO.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            gtStatusListDTO.add(gtStatusDTO);
        }
        response.setStatuses(gtStatusListDTO);
        if (!gtStatusListDTO.isEmpty()) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }

        return response;
    }

    public GtToolCriticalityResponseListDTO getGtToolCriticalities(GtToolCriticalityRequestDTO req) {
        GtToolCriticalityResponseListDTO response = new GtToolCriticalityResponseListDTO();

        GtToolCriticalityResponseDTO gtToolCriticalityDTO;
        List<GtToolCriticality> gtToolCriticalities = toolDAO.gtToolCriticalities(req.getBusinessUnit());
        List<GtToolCriticalityResponseDTO> gtToolCriticalityListDTO = new ArrayList(gtToolCriticalities.size());
        for (GtToolCriticality gtToolCriticality : gtToolCriticalities) {
            gtToolCriticalityDTO = new GtToolCriticalityResponseDTO();
            PropertyHelper.copyProperties(gtToolCriticality, gtToolCriticalityDTO);
            gtToolCriticalityDTO.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            gtToolCriticalityListDTO.add(gtToolCriticalityDTO);
        }
        response.setToolCriticalities(gtToolCriticalityListDTO);
        if (!gtToolCriticalityListDTO.isEmpty()) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }

        return response;
    }

    public StockRoomLocationResponseListDTO getStockRoomLocations(StockRoomLocationRequestDTO req) {
        StockRoomLocationResponseListDTO response = new StockRoomLocationResponseListDTO();
        StockRoomLocationResponseDTO stockRoomLocationDTO;
        List<GtLocation> stockRoomLocations = toolDAO.getStockRoomLoctions(req.getBusinessUnit(), req.getStockRoom(), req.getgType());
        List<StockRoomLocationResponseDTO> stockRoomLocationListDTO = new ArrayList(stockRoomLocations.size());
        for (GtLocation stockRoomLocation : stockRoomLocations) {
            stockRoomLocationDTO = new StockRoomLocationResponseDTO();
            PropertyHelper.copyProperties(stockRoomLocation, stockRoomLocationDTO);
            stockRoomLocationDTO.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            stockRoomLocationListDTO.add(stockRoomLocationDTO);
        }
        response.setStockRoomLocations(stockRoomLocationListDTO);
        if (!stockRoomLocationListDTO.isEmpty()) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }

        return response;
    }

    public WorkOrderOperationResponseListDTO getWorkOrderOperations(WorkOrderOperationRequestDTO req) {
        WorkOrderOperationResponseListDTO response = new WorkOrderOperationResponseListDTO();
        WorkOrderOperationResponseDTO woOperationDTO;
        List<GWorkOrderOperationSteps> woOperations = workOrderDAO.getGWorkOrderOperationSteps(req.getWorkOrder(), req.getBusinessUnit());
        List<WorkOrderOperationResponseDTO> woOperationListDTO = new ArrayList(woOperations.size());
        for (GWorkOrderOperationSteps woOperation : woOperations) {
            woOperationDTO = new WorkOrderOperationResponseDTO();
            PropertyHelper.copyProperties(woOperation, woOperationDTO);
            woOperationDTO.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            woOperationListDTO.add(woOperationDTO);
        }
        response.setWorkOrderOperations(woOperationListDTO);
        if (!woOperationListDTO.isEmpty()) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }

        return response;
    }

    public AssetSaveResponseDTO updateAssetUsageWOs(AssetUsageSaveRequestListDTO req) throws Exception {
        AssetSaveResponseDTO saveUsageResponse = new AssetSaveResponseDTO();
        RecordToolUsageResponseDTO usageResp;
        Boolean result = false;
        for (RecordToolUsageRequestDTO usageReq : req.getAssetUsages()) {
            usageResp = toolUsageService.updateToolUsageWO(usageReq);
            if (!result) {
                result = usageResp.getIsMasterUdpated();
                saveUsageResponse.setIsAssetUpdated(result);
                saveUsageResponse.setMessage(usageResp.getMessage());
            }
        }

        return saveUsageResponse;
    }

    public AssetSaveResponseDTO updateAssetUsageIPs(AssetUsageSaveRequestListDTO req) throws Exception {
        AssetSaveResponseDTO saveUsageResponse = new AssetSaveResponseDTO();
        
        //Boolean result = false;
        for (RecordToolUsageRequestDTO usageReq : req.getAssetUsages()) {
            IpToolUsageRequestDTO ipToolUsageReq = new IpToolUsageRequestDTO();
            ipToolUsageReq.setBusinessUnit(usageReq.getBusinessUnit());
            ipToolUsageReq.setIpsn(usageReq.getModuleSn());

            ipToolUsageService.getIpToolUsage(ipToolUsageReq);

            //if (!ipToolUsageResp.getIpToolUsage().isEmpty()) {
            IpToolUsageDTO dto = new IpToolUsageDTO();

            dto.setBusinessUnit(usageReq.getBusinessUnit());
            dto.setCritCode(usageReq.getCritCode());
            dto.setCritType(usageReq.getCritType());
            dto.setCritSn(usageReq.getCritSn());

            dto.setIpsn(usageReq.getModuleSn());
            dto.setLoginid(usageReq.getLoginid());
            dto.setToolNum(usageReq.getToolNum());
            //dto.setToolNumDesc(usageReq.getToolNumDesc());

            ipToolUsageService.saveTool(dto);
            //}

//            usageResp = toolUsageService.updateToolUsageIP(usageReq);
//            
//            if (!result) {
//                result = usageResp.getIsMasterUdpated();
//                saveUsageResponse.setIsAssetUpdated(result);
//                saveUsageResponse.setMessage(usageResp.getMessage());
//            }
        }

        return saveUsageResponse;
    }

    private void checkOutAsset(AssetSaveRequestDTO asset) throws Exception {
        GtMaster gtMaster = toolDAO.getGtMaster(asset.getToolNum(), asset.getBusinessUnit(), null, null);
        String toolType = gtMaster.getGtype();
        String stockRoom = gtMaster.getStockRoom();

        List<String> businessUnits = businessUnitService.getBusinessUnitList(asset.getBusinessUnit());
        GtType gtType = toolDAO.getGtType(gtMaster.getGtype(), businessUnits);
        
        if (isNullorEmpty(asset.getStockRoomLocation())) {
            asset.setStockRoomLocation(gtMaster.getLocation());
        }
        if (isNull(asset.getDueDate())) {
            Date dueDate = calculateToolDueDate(asset.getBusinessUnit(), gtMaster, gtType);
            asset.setDueDate(dueDate);
        }
        //CheckOut = Insert
        insertOrUpdateGtToolUse(asset, toolType, stockRoom, EnumTypes.ASSET_TRANSACTION_TYPE.CHECK_OUT_EMPLOYEE);

        updateGtMaster(asset, toolType, stockRoom, EnumTypes.ASSET_TRANSACTION_TYPE.CHECK_OUT_EMPLOYEE, gtType);
    }

    /**
     * get the asset from the DAO set the new properties, updateRelation locations and
     * check-in by employee are the same If the current gtStatusCode is 'OE' or
     * '', then change to 'IE', otherwise leave increment revision save the
     * asset (saveGtMaster) which will handle history as well. save
     * GT_PREVENT_MAINTENANCE record if needed
     *
     * @param asset
     */
    private void checkInAsset(AssetSaveRequestDTO asset) throws Exception {
        GtMaster gtMaster = toolDAO.getGtMaster(asset.getToolNum(), asset.getBusinessUnit(), null, null);
        String toolType = gtMaster.getGtype();
        String stockRoom = gtMaster.getStockRoom();

        if (isNullorEmpty(asset.getStockRoomLocation())) {
            asset.setStockRoomLocation(gtMaster.getLocation());
        }

        if (isNullorEmpty(asset.getGtStatusCode()) || "OE".equalsIgnoreCase(asset.getGtStatusCode())) {
            asset.setGtStatusCode("IE");
        }
        
        List<String> businessUnits = businessUnitService.getBusinessUnitList(asset.getBusinessUnit());
        GtType gtType = toolDAO.getGtType(gtMaster.getGtype(), businessUnits);

        //CheckIn=Update
        insertOrUpdateGtToolUse(asset, toolType, stockRoom, EnumTypes.ASSET_TRANSACTION_TYPE.CHECK_IN_EMPLOYEE);

        updateGtMaster(asset, toolType, stockRoom, EnumTypes.ASSET_TRANSACTION_TYPE.CHECK_IN_EMPLOYEE, gtType);

        updateIntervals(asset);
    }

    private void updateGtMaster(AssetSaveRequestDTO asset, String toolType, String stockRoom, ASSET_TRANSACTION_TYPE assetTranType, GtType gtType) throws SQLException, Exception {
        Date currentDBDate = dateUtils.getCurrentUTCDate();
        GtMaster gtMaster = toolDAO.getGtMaster(asset.getToolNum(), asset.getBusinessUnit(), toolType, stockRoom);
        //PropertyHelper.copyProperties(asset, gtMaster);

        long rev = !isNull(gtMaster.getToolNumRev()) ? gtMaster.getToolNumRev() : 0L;
        gtMaster.setToolNumRev(rev + 1L);
        gtMaster.setGtStatusCode(asset.getGtStatusCode());  //OE
        gtMaster.setStatusCodeDate(currentDBDate);
        gtMaster.setDateModified(currentDBDate);
        gtMaster.setWhoModified(asset.getLoginId());
        gtMaster.setStatusCodeLogin(asset.getRequestingEmployee());
        gtMaster.setToolNum(asset.getToolNum());
        gtMaster.setGtype(toolType);
        gtMaster.setStockRoom(stockRoom);
        gtMaster.setBusinessUnit(asset.getBusinessUnit());
        gtMaster.setDueDate(null);
        gtMaster.setEscTransDate(null);
        gtMaster.setEscTransLoginid(null);

        if (assetTranType == EnumTypes.ASSET_TRANSACTION_TYPE.CHECK_OUT_EMPLOYEE) {
            gtMaster.setLocationCode(!isNullorEmpty(asset.getLocationCode()) ? asset.getLocationCode() : gtMaster.getLocationCode());
            gtMaster.setEscCalibDate(getEscCalibDate(asset.getBusinessUnit(), gtMaster, gtType));
            gtMaster.setEscCalibLoginid(null);
            gtMaster.setDueDate(asset.getDueDate());
            gtMaster.setEscTransDate(getEscTransectionDate(asset.getBusinessUnit(), gtMaster, gtType));
            gtMaster.setRecalcCalDue("F");
        } else if (assetTranType == EnumTypes.ASSET_TRANSACTION_TYPE.UPDATE_LOCATION_EMPLOYEE) {
            gtMaster.setLocationCode(!isNullorEmpty(asset.getLocationCode()) ? asset.getLocationCode() : gtMaster.getLocationCode());
            gtMaster.setEscCalibDate(getEscCalibDate(asset.getBusinessUnit(), gtMaster, gtType));
            gtMaster.setEscCalibLoginid(null);
            gtMaster.setRecalcCalDue("F");
        } else if (assetTranType == EnumTypes.ASSET_TRANSACTION_TYPE.CHECK_IN_EMPLOYEE) {
            gtMaster.setLocation(!isNullorEmpty(asset.getStockRoomLocation()) ? asset.getStockRoomLocation() : gtMaster.getLocation());
            gtMaster.setEscCalibDate(getEscCalibDate(asset.getBusinessUnit(), gtMaster, gtType));
            gtMaster.setEscCalibLoginid(null);
            gtMaster.setLastActivityDate(currentDBDate);
            gtMaster.setToolCriticalityCode(!isNullorEmpty(asset.getToolCriticality()) ? asset.getToolCriticality() : gtMaster.getToolCriticalityCode());
            gtMaster.setPriority(!isNull(asset.getPriority()) ? asset.getPriority() : gtMaster.getPriority());
        }
        toolDAO.saveGtMaster(gtMaster);
    }

    public Date getEscCalibDate(String businessUnit, GtMaster gtMaster, GtType gtType) {
        int escNotifyCalib = 0;
        Date escCalDate = null;

        if (!isNull(gtType)) {
            Integer escNotifyCalibObj = gtType.getEscNotifyCalib();
            escNotifyCalib = (int)((escNotifyCalibObj != null) ? escNotifyCalibObj : 0);
            
            if(escNotifyCalib == 0 && "T".equals(gtType.getSendWarnDirectToEscid())) {
                if(gtType.getEscOverdueCalib() != null) {
                    Integer escOverdueCalibObj = gtType.getEscOverdueCalib();
                    escNotifyCalib = (int)((escOverdueCalibObj != null) ? escOverdueCalibObj : 0);
                } else {
                    return null;
                }
            } else {
                if(gtType.getEscNotifyCalib() == null) {
                    return null;
                }
            }
        }
        if (!isNull(gtMaster.getCalDueDate())) {
            escCalDate = nextDateInRange.calculateNextDate(gtMaster.getCalDueDate(), escNotifyCalib, businessUnit);
        }

        return escCalDate;
    }
    
    public Date getEscTransectionDate(String businessUnit, GtMaster gtMaster, GtType gtType) {
        int escNotifyTran = 0;
        Date escNotifyTransDate = null;

        if (!isNull(gtType)) {
            Integer escNotifyTranObj = gtType.getEscNotifyTran();
            escNotifyTran = (int)((escNotifyTranObj != null)? escNotifyTranObj : 0);
            
            if(escNotifyTran == 0 && "T".equals(gtType.getSendWarnDirectToEscid())) {
                if(gtType.getEscOverdueTran() != null) {
                    Integer escOverdueTranObj = gtType.getEscOverdueTran();
                    escNotifyTran = (int)((escOverdueTranObj != null) ? escOverdueTranObj : 0);
                } else {
                    return null;
                }
            } else {
                if(gtType.getEscNotifyTran() == null) {
                    return null;
                }
            }
        }
        if (!isNull(gtMaster.getDueDate())) {
            escNotifyTransDate = nextDateInRange.calculateNextDate(gtMaster.getDueDate(), escNotifyTran, businessUnit);
        }
        return escNotifyTransDate;
    }
    
    public Date getEscPmDate(String businessUnit, GtPreventMaintenance gtPm, GtType gtType) {
        int escNotifyPm = 0;
        Date escPmDate = null;

        if (!isNull(gtType)) {
            Integer escNotifyPmObj = gtType.getEscNotifyPm();
            escNotifyPm = (int)((escNotifyPmObj != null) ? escNotifyPmObj : 0);
            
            if(escNotifyPm == 0 && "T".equals(gtType.getSendWarnDirectToEscid())) {
                if(gtType.getEscOverduePm() != null) {
                    Integer escOverduePmObj = gtType.getEscOverduePm();
                    escNotifyPm = (int)((escOverduePmObj != null) ? escOverduePmObj : 0);
                } else {
                    return null;
                }
            }  else {
                if(gtType.getEscNotifyPm() == null) {
                    return null;
                }
            }
        }
        if (!isNull(gtPm.getPmDueDate())) {
            escPmDate = nextDateInRange.calculateNextDate(gtPm.getPmDueDate(), escNotifyPm, businessUnit);
        }
        return escPmDate;
    }

    public Date calculateToolDueDate(String businessUnit, GtMaster gtMaster, GtType gtType) throws SQLException {
        if(gtMaster == null){}
        int defaultNumDays = 0;
        Date dueDate = null;
        Date currentDate = dateUtils.getCurrentUTCDate();
        if (!isNull(gtType)) {
            Long defaultNumDaysToReturn = gtType.getDfltNumDysCkO();
            if(defaultNumDaysToReturn != null) {
                defaultNumDays = defaultNumDaysToReturn.intValue();
                dueDate = nextDateInRange.getNextDateInRange(currentDate, defaultNumDays, businessUnit);
                if (currentDate.compareTo(dueDate) == 0) {
                    dueDate = dateUtils.addDay(dueDate, defaultNumDays);
                }
            } else {
                //40673
                return null;
            }
        }
        return dueDate;
    }
    private void insertOrUpdateGtToolUse(AssetSaveRequestDTO asset, String toolType, String stockRoom, ASSET_TRANSACTION_TYPE assetTranType) throws SQLException, Exception {
        Date currentDBDate = dateUtils.getCurrentUTCDate();
        GtToolUse gtToolUse = null; //new GtToolUse();
        Long mtsn;

        //CheckOut=Insert
        if (assetTranType == EnumTypes.ASSET_TRANSACTION_TYPE.CHECK_OUT_EMPLOYEE) {
            gtToolUse = new GtToolUse(); //assumes validation has been done otherwise we wouldn't be this far to insert another "O" record
            gtToolUse.setToolNumStatus("O");
            gtToolUse.setOutEmployee(asset.getRequestingEmployee());
            gtToolUse.setOutDate(currentDBDate);
            gtToolUse.setOutLocation(asset.getStockRoomLocation());
            gtToolUse.setOutStockRoom(stockRoom);
            gtToolUse.setDueDate(asset.getDueDate());
            gtToolUse.setIssuedToLocation(asset.getLocationCode());
            mtsn = 0L; //we don't currently pass in toolUseOutMtsn, but we should default to 0 rather than null
            gtToolUse.setToolUseOutMtsn(mtsn);
        } //CheckIn=Update
        else if (assetTranType == EnumTypes.ASSET_TRANSACTION_TYPE.CHECK_IN_EMPLOYEE) {
            gtToolUse = toolDAO.getGtUseObject(GtToolUse.class, asset.getToolNum(), toolType, asset.getBusinessUnit()); //assumes validation has been done and we will be updating an "O" record to "I"
            if (gtToolUse == null) {
                StringBuilder errorMsg = new StringBuilder("Unable to Check in Employee. Received :\n")
                        .append("Tool Number : ")
                        .append(asset.getToolNum())
                        .append("\n")
                        .append("Tool Type : ")
                        .append(toolType)
                        .append("\n")
                        .append("Business Unit : ")
                        .append(asset.getBusinessUnit())
                        .append("\n");
                throw new Exception(errorMsg.toString());
            }
            gtToolUse.setToolNumStatus("I");
            gtToolUse.setInEmployee(asset.getRequestingEmployee());
            gtToolUse.setInDate(currentDBDate);
            gtToolUse.setInLocation(asset.getStockRoomLocation());
            gtToolUse.setInStockRoom(stockRoom);
            gtToolUse.setDueDate(null);
            mtsn = 0L;
            if (!isNullorEmpty(asset.getCheckInComment())) {
                mtsn = memoService.saveMemo("GT", asset.getBusinessUnit(), asset.getCheckInComment(), mtsn);
            }
            gtToolUse.setToolUseInMtsn(mtsn);
        }
        gtToolUse.setGtStatusCode(asset.getGtStatusCode());
        //shouldn't be null ever, but if so let's fail early.
        gtToolUse.setGtype(toolType);
        gtToolUse.setBusinessUnit(asset.getBusinessUnit());
        gtToolUse.setToolNum(asset.getToolNum());
        toolDAO.saveGtToolUse(gtToolUse);
    }

    private void updateIntervals(AssetSaveRequestDTO asset) throws SQLException, Exception {
        Date currentDBDate = dateUtils.getCurrentUTCDate();
        //Reading GT Intevals for a Tool
        List<GtIntervalResult> gtIntervalResults = toolDAO.getGtIntervalResults(asset.getToolNum(), asset.getBusinessUnit());

        //Reading Preventive Maintenance for a Tool and Interval Types
        for (GtIntervalResult interval : gtIntervalResults) {
            List<GtPreventMaintenance> gtPreventMaintenances
                    = toolDAO.getGtPMs(asset.getToolNum(), asset.getBusinessUnit(), interval.getIntervalType(), "");
            for (GtPreventMaintenance pmInterval : gtPreventMaintenances) {
                pmInterval.setPmDueDate(calculateDueDate(pmInterval));
                pmInterval.setWhoModified(asset.getRequestingEmployee());
                pmInterval.setDateModified(currentDBDate);
                toolDAO.saveGtPM(pmInterval);
            }
        }
    }

    private Date calculateDueDate(GtPreventMaintenance pm) throws SQLException {
        Date currentDBDate = dateUtils.getCurrentUTCDate();
        Date resultDueDate = pm.getPmDueDate();

        if (pm.getIntervalsQtyToDate().compareTo(pm.getPmIntervalFrequency().add(pm.getPmLastIntervalCompleted())) >= 0 &&
                isNull(resultDueDate) || resultDueDate.after(currentDBDate)) {
            resultDueDate = currentDBDate;
        }

        return resultDueDate;
    }

    public AssetUsageIpSnResponseListDTO getAssetUsageIpSns(AssetUsageIpSnRequestDTO req) {
        AssetUsageIpSnResponseListDTO response = new AssetUsageIpSnResponseListDTO();

        List<AssetUsageIpSnResponseDTO> usageIpSns = new ArrayList<>();
        Map<Long, AssetUsageIpCriteriaResponseListDTO> criteriaMap = new HashMap<>();
        
        List<Long> inspections = inspectionDAO.getIpSnList(req.getBusinessUnit(), req.getWorkOrder(), req.getOperationCode(), req.getStepOrder(), req.getSubStepOrder());

        for (Long ipsn : inspections) {
            AssetUsageIpSnResponseDTO dto = new AssetUsageIpSnResponseDTO();

            dto.setIpsn(ipsn);
            usageIpSns.add(dto);

            AssetUsageIpCriteriaResponseListDTO criteriaRespList = new AssetUsageIpCriteriaResponseListDTO();
            List<AssetUsageIpCriteriaResponseDTO> critDTOs = new ArrayList<>();

            List<IpResult> fetched = inspectionDAO.getIpTransactCriteria(req.getBusinessUnit(), ipsn);

            for (IpResult criterion : fetched) {
                AssetUsageIpCriteriaResponseDTO critResponse = new AssetUsageIpCriteriaResponseDTO();
                critResponse.setCritCode(criterion.getCritCode());
                critResponse.setCritType(criterion.getCritType());
                critResponse.setCritSn(criterion.getCritSn());

                critDTOs.add(critResponse);
            }
            criteriaRespList.setIpCriteria(critDTOs);
            criteriaMap.put(ipsn, criteriaRespList);
        }

        response.setUsageIpSNs(usageIpSns);
        response.setCriteria(criteriaMap);

        return response;
    }

}
