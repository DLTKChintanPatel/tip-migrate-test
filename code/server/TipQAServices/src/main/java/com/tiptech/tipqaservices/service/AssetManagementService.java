/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.ToolDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GtIntervalResult;
import com.tiptech.tipqadatamodel.domain.GtLocation;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.GtPreventMaintenance;
import com.tiptech.tipqadatamodel.domain.GtStatus;
import com.tiptech.tipqadatamodel.domain.GtToolCriticality;
import com.tiptech.tipqadatamodel.domain.GtToolUse;
import com.tiptech.tipqadatamodel.domain.GtType;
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
import com.tiptech.tipqadatamodel.util.StringHelper;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import com.tiptech.tipqaservices.dto.AssetUsageSaveRequestListDTO;
import com.tiptech.tipqaservices.dto.GtStatusRequestDTO;
import com.tiptech.tipqaservices.dto.GtStatusResponseDTO;
import com.tiptech.tipqaservices.dto.GtStatusResponseListDTO;
import com.tiptech.tipqaservices.dto.GtToolCriticalityRequestDTO;
import com.tiptech.tipqaservices.dto.GtToolCriticalityResponseDTO;
import com.tiptech.tipqaservices.dto.GtToolCriticalityResponseListDTO;
import com.tiptech.tipqaservices.dto.RecordToolUsageRequestDTO;
import com.tiptech.tipqaservices.dto.RecordToolUsageResponseDTO;
import com.tiptech.tipqaservices.dto.StockRoomLocationRequestDTO;
import com.tiptech.tipqaservices.dto.StockRoomLocationResponseDTO;
import com.tiptech.tipqaservices.dto.StockRoomLocationResponseListDTO;
import com.tiptech.tipqaservices.dto.WorkOrderOperationRequestDTO;
import com.tiptech.tipqaservices.dto.WorkOrderOperationResponseDTO;
import com.tiptech.tipqaservices.dto.WorkOrderOperationResponseListDTO;
import com.tiptech.tipqaservices.util.NextDateInRange;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author mob
 */

@Service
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
    private WorkOrderDAO workOrderDAO;
    
    @Autowired
    private ToolUsageService toolUsageService;
    
    @Autowired
    private MemoService memoService;
    
    /**
     *
     * @param req AssetRequestDTO
     * @return an asset by supplying the Tool Number and Business Unit.
     * @throws java.lang.InstantiationException
     * @throws java.lang.IllegalAccessException
     * @throws java.sql.SQLException
     */
    public AssetResponseDTO getAsset(AssetRequestDTO req) throws InstantiationException, IllegalAccessException, SQLException {
        AssetResponseDTO resp = new AssetResponseDTO();
        String validationResult;
        GtMaster tool = toolDAO.getGtMaster(req.getToolNum(), req.getBusinessUnit(), null, null);
        /** TODO!!! Add another validation for loginid/pwd/GtType parameter etc. */
        if (isNull(tool)) {
            validationResult = "Tool number doesn't exist in GT Master";
        }
        else {
            validationResult = validationService.validateAsset(req, tool);
            if (validationResult.isEmpty()) {
                resp.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                resp.setToolNum(tool.getToolNum());
                resp.setToolNumDesc(tool.getToolNumDesc());
                resp.setCalDueDate(tool.getCalDueDate());
                resp.setGtStatusCode(tool.getGtStatusCode());
                resp.setGtype(tool.getGtype());
                resp.setStockRoom(tool.getStockRoom());
                resp.setToolCriticalityCode(tool.getToolCriticalityCode());
                resp.setPriority(tool.getPriority());
            }
        }
        
        if (!validationResult.isEmpty()) {
            resp.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            resp.setMessage(validationResult);
        }

        return resp;
    }

    /**
     * for each asset in the AssetSaveRequestListDTO, call updateAsset
     * @param req
     * @return
     * @throws java.lang.Exception
     */
    public AssetSaveResponseDTO updateAssetLocations(AssetSaveRequestListDTO req) throws Exception {
        AssetSaveResponseDTO assetSave = new AssetSaveResponseDTO();
        for(AssetSaveRequestDTO asset : req.getSaveRequests()) {
            asset.setGtStatusCode("IE");
            checkInAsset(asset);
            
            asset.setGtStatusCode("OE");
            checkOutAsset(asset);
	}
        
        /** TODO!!! Set the result (Boolean flag and message) from an error if any during save. */
        assetSave.setIsAssetUpdated(Boolean.TRUE);
        
        return assetSave;
    }
                                
    /**
     * this method will update all the assets into GT_TOOL_USE/GT_MASTER/GT_MASTER_HIST.
     * @param req assetSaveRequests
     * @return
     * @throws java.lang.Exception
     */
    public AssetSaveResponseDTO checkOutAssets(AssetSaveRequestListDTO req) throws Exception {
        AssetSaveResponseDTO assetSave = new AssetSaveResponseDTO();
        for(AssetSaveRequestDTO asset : req.getSaveRequests()) {
            checkOutAsset(asset);
	}
        
        /** TODO!!! Set the result (Boolean flag and message) from an error if any during save. */
        assetSave.setIsAssetUpdated(Boolean.TRUE);
        
        return assetSave;
    }
				
    public AssetSaveResponseDTO checkInAssets(AssetSaveRequestListDTO req) throws Exception {
        AssetSaveResponseDTO assetSave = new AssetSaveResponseDTO();
        for(AssetSaveRequestDTO asset : req.getSaveRequests()) {
            checkInAsset(asset);
	}
        
        /** TODO!!! Set the result (Boolean flag and message) from an error if any during save. */
        assetSave.setIsAssetUpdated(Boolean.TRUE);
        
        return assetSave;
    }
				
    public GtStatusResponseListDTO getGtStatuses(GtStatusRequestDTO  req) {
        GtStatusResponseListDTO response = new GtStatusResponseListDTO();
        GtStatusResponseDTO gtStatusDTO;
        List<GtStatus> gtStatuses = toolDAO.getGtStatuses(req.getBusinessUnit());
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
        for(RecordToolUsageRequestDTO usageReq : req.getAssetUsages()) {
            usageResp = toolUsageService.updateToolUsageWO(usageReq);
            if (!result) {
                result = usageResp.getIsMasterUdpated();
                saveUsageResponse.setIsAssetUpdated(result);
                saveUsageResponse.setMessage(usageResp.getMessage());
            }
	}
        
        return saveUsageResponse;
    }

    private void checkOutAsset(AssetSaveRequestDTO asset) throws Exception {
	GtMaster gtMaster = toolDAO.getGtMaster(asset.getToolNum(), asset.getBusinessUnit(), null, null);
	String toolType = gtMaster.getGtype();
	String stockRoom = gtMaster.getStockRoom();

        if (StringHelper.isNullorEmpty(asset.getStockRoomLocation())) {
            asset.setStockRoomLocation(gtMaster.getLocation());
        }
        
        //CheckOut = Insert
        insertOrUpdateGtToolUse(asset, toolType, stockRoom, EnumTypes.ASSET_TRANSACTION_TYPE.CHECK_OUT_EMPLOYEE);
					
	updateGtMaster(asset, toolType, stockRoom, EnumTypes.ASSET_TRANSACTION_TYPE.CHECK_OUT_EMPLOYEE);
    }
				
    /**
    * get the asset from the DAO
    * set the new properties, update locations and check-in by employee are the same
    * If the current gtStatusCode is 'OE' or '', then change to 'IE', otherwise leave
    * increment revision
    * save the asset (saveGtMaster) which will handle history as well.
    * save GT_PREVENT_MAINTENANCE record if needed
     * @param asset
     */
    private void checkInAsset(AssetSaveRequestDTO asset) throws Exception {
	GtMaster gtMaster = toolDAO.getGtMaster(asset.getToolNum(), asset.getBusinessUnit(), null, null);
	String toolType = gtMaster.getGtype();
	String stockRoom = gtMaster.getStockRoom();
        
        if (StringHelper.isNullorEmpty(asset.getStockRoomLocation())) {
            asset.setStockRoomLocation(gtMaster.getLocation());
        }
        
        if (isNullorEmpty(asset.getGtStatusCode()) || "OE".equalsIgnoreCase(asset.getGtStatusCode())) {
            asset.setGtStatusCode("IE");
        }
        
        //CheckIn=Update
        insertOrUpdateGtToolUse(asset, toolType, stockRoom, EnumTypes.ASSET_TRANSACTION_TYPE.CHECK_IN_EMPLOYEE);
        
        updateGtMaster(asset, toolType, stockRoom, EnumTypes.ASSET_TRANSACTION_TYPE.CHECK_IN_EMPLOYEE);

        updateIntervals(asset);
    }
				
    private void updateGtMaster(AssetSaveRequestDTO asset, String toolType, String stockRoom, ASSET_TRANSACTION_TYPE assetTranType) throws SQLException, Exception {
        Date currentDBDate = dateUtils.getCurrentDBDate();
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
            gtMaster.setLocationCode(!asset.getLocationCode().isEmpty() ? asset.getLocationCode() : gtMaster.getLocationCode());
            gtMaster.setEscCalibDate(getEscCalibDate(asset, gtMaster));
            gtMaster.setEscCalibLoginid(null);
            gtMaster.setCalDueDate(null);
            gtMaster.setRecalcCalDue("F");
        }
        else if (assetTranType == EnumTypes.ASSET_TRANSACTION_TYPE.CHECK_IN_EMPLOYEE) {
            gtMaster.setLocation(!asset.getStockRoomLocation().isEmpty() ? asset.getStockRoomLocation() : gtMaster.getLocation());
            gtMaster.setLastActivityDate(currentDBDate);
            gtMaster.setToolCriticalityCode(asset.getToolCriticality());
            gtMaster.setPriority(!isNull(asset.getPriority()) ? asset.getPriority() : gtMaster.getPriority());
        }
        toolDAO.saveGtMaster(gtMaster);
    }
	
    private Date getEscCalibDate(AssetSaveRequestDTO asset, GtMaster gtMaster) {
        int escNotifyCalib = 0;
	int escNotifyTran = 0;
        Date escCalDate = null;

        /** TODO!!!  How do we get Master Business Unit?*/
	GtType gtType = toolDAO.getGtType(gtMaster.getGtype(), asset.getBusinessUnit(), null /*asset.getMasetBusinessUnit()*/);
	if (!isNull(gtType)) {
            escNotifyCalib = gtType.getEscNotifyCalib();
            escNotifyTran = gtType.getEscNotifyTran();
	}
	if (!isNull(gtMaster.getCalDueDate()) && (escNotifyTran != 0)) {
            escCalDate = nextDateInRange.getNextDateInRange(gtMaster.getCalDueDate(), escNotifyCalib, asset.getBusinessUnit());
            if (gtMaster.getCalDueDate().compareTo(escCalDate) == 0) {
                escCalDate = dateUtils.addDay(escCalDate, escNotifyTran);
            }
        }

        return escCalDate;
    }
    
    private void insertOrUpdateGtToolUse(AssetSaveRequestDTO asset, String toolType, String stockRoom, ASSET_TRANSACTION_TYPE assetTranType) throws SQLException, Exception {
        Date currentDBDate = dateUtils.getCurrentDBDate();
        GtToolUse gtToolUse = new GtToolUse();

        //CheckOut=Insert
        if (assetTranType == EnumTypes.ASSET_TRANSACTION_TYPE.CHECK_OUT_EMPLOYEE) {
            gtToolUse.setToolNumStatus("O");
            gtToolUse.setOutEmployee(asset.getRequestingEmployee());
            gtToolUse.setOutDate(currentDBDate);
            gtToolUse.setOutLocation(asset.getStockRoomLocation());
            gtToolUse.setOutStockRoom(stockRoom);
        }
        //CheckIn=Update
        else if (assetTranType == EnumTypes.ASSET_TRANSACTION_TYPE.CHECK_IN_EMPLOYEE) {
            gtToolUse.setToolNumStatus("I");
            gtToolUse.setInEmployee(asset.getRequestingEmployee());
            gtToolUse.setInDate(currentDBDate);
            gtToolUse.setInLocation(asset.getStockRoomLocation());
            gtToolUse.setInStockRoom(stockRoom);
        }

        Long mtsn = 0L;
        mtsn = memoService.saveMemo("GT", asset.getCheckInComment(), asset.getBusinessUnit(), mtsn);
        gtToolUse.setToolUseInMtsn(mtsn);

        gtToolUse.setGtype(toolType);
        gtToolUse.setBusinessUnit(asset.getBusinessUnit());
        gtToolUse.setToolNum(asset.getToolNum());
        toolDAO.saveGtToolUse(gtToolUse);
    }
	
    private void updateIntervals(AssetSaveRequestDTO asset) throws SQLException, Exception {
        Date currentDBDate = dateUtils.getCurrentDBDate();
        //Reading GT Intevals for a Tool
        List<GtIntervalResult> gtIntervalResults = toolDAO.getGtIntervalResults(asset.getToolNum(), asset.getBusinessUnit());

        //Reading Preventive Maintenance for a Tool and Interval Types
        for(GtIntervalResult interval : gtIntervalResults) {
            List<GtPreventMaintenance> gtPreventMaintenances = 
                    toolDAO.getGtPMs(asset.getToolNum(), asset.getBusinessUnit(), interval.getIntervalType(), "");
            for(GtPreventMaintenance pmInterval : gtPreventMaintenances) {
                pmInterval.setPmDueDate(calculateDueDate(pmInterval));
                pmInterval.setWhoModified(asset.getRequestingEmployee());
                pmInterval.setDateModified(currentDBDate);
                toolDAO.saveGtPM(pmInterval);
            }
        }
    }
	
    private Date calculateDueDate(GtPreventMaintenance pm) throws SQLException {
        Date currentDBDate = dateUtils.getCurrentDBDate();
        Date resultDueDate = pm.getPmDueDate();
        
        if (pm.getIntervalsQtyToDate().compareTo(pm.getPmIntervalFrequency().add(pm.getPmLastIntervalCompleted())) >= 0) {
            if (isNull(resultDueDate) || resultDueDate.after(currentDBDate)) {
                resultDueDate = currentDBDate;
            }
        }

        return resultDueDate;
    }

}
