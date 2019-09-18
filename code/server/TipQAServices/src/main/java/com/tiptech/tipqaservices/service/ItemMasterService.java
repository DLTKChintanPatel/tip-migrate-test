// LINT_TAG 4DDF5FC930F8D6E203505009343EF3EBE201D21A912CA3323782B5F686AE8882
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.GProcessCodesDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dto.GetItemMasterQueryResponseObject;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.domain.GAltItem;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GItemMasterExt;
import com.tiptech.tipqadatamodel.domain.GPnToOperation;
import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.FindPartNumberRequestDTO;
import com.tiptech.tipqadatamodel.dto.GItemMasterPartInfoRequestDTO;
import com.tiptech.tipqadatamodel.dto.GItemMasterPartInfoResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetItemMasterQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetItemMasterQueryResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import com.tiptech.tipqaservices.dto.CreateOrUpdateOpportunityCountRequestDTO;
import com.tiptech.tipqaservices.dto.FindPartNumberResponseDTO;
import com.tiptech.tipqaservices.dto.GetAlternatePartListRequestDTO;
import com.tiptech.tipqaservices.dto.GetAlternatePartListResponseDTO;
import com.tiptech.tipqaservices.dto.GetPnToOpeationRelListRequestDTO;
import com.tiptech.tipqaservices.dto.GetPnToOpeationRelListResponseDTO;
import com.tiptech.tipqaservices.dto.ItemMasterGetItemRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterResponseDTO;
import com.tiptech.tipqaservices.dto.SaveItemMasterMassUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SaveItemMasterMassUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SaveItemMasterRequestDTO;
import java.lang.reflect.InvocationTargetException;
import java.sql.SQLException;
import java.util.Iterator;
import java.util.List;
import static java.util.Objects.isNull;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service( value = "ItemMasterService" )
@Scope( "singleton" )
public class ItemMasterService {

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private GSetupDAO gSetupDAO;
    
    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private OperationCodeService operationCodeService;
    
    @Autowired
    private GProcessCodesDAO gProcessCodesDAO;
    
    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    @Autowired
    private SerialNumberRangeService serialNumberRangeService;

    @Autowired
    private ExportLicenseService exportLicenseSvc;

    final static Logger logger = LogManager.getLogger( ItemMasterService.class );

    public ItemMasterResponseDTO getItemMaster ( ItemMasterRequestDTO req ) throws Exception {
        ItemMasterResponseDTO response = new ItemMasterResponseDTO();

        String bu = req.getBusinessUnit();
        if ( StringUtils.isEmpty( bu ) ) {
            bu = userInfo.getBusinessUnit();
        }

        List<String> buList = businessUnitService.getBusinessUnitList( req.getBusinessUnit() );

        GItemMaster item = itemDAO.getItemMaster( req.getPartNumber(), buList );
        if(item!=null) {
            response.setItemMasterExt(itemDAO.getItemMasterExt( req.getPartNumber(), buList ));
        }
        response.setItemMaster( item );

        return response;
    }

    public String getTraceBySerialNumber ( ItemMasterGetItemRequestDTO request ) throws Exception {
        List<String> businessUnits = businessUnitService.getBusinessUnitList( request.getBusinessUnit() );
        String traceBySerialStatus = "";
        GItemMaster gItemMaster = itemDAO.getItemMaster( request.getPartNum(), businessUnits );

        try {
            traceBySerialStatus = gItemMaster.getTraceBySerialNumber();
        } catch ( Throwable th ) {
            String err = "Bad request parameter passed to getItemMaster(). Parameters = " + request.toString();
            logger.error( th.getMessage() );
            return err;
        }
        return traceBySerialStatus;
    }

    public GItemMasterPartInfoResponseDTO getPartInfo ( GItemMasterPartInfoRequestDTO request ) throws Exception {

        GItemMasterPartInfoResponseDTO response = itemDAO.getPartInfo( request );

        return response;

    }
    
    public GetItemMasterQueryResponseDTO getItemMasterQueryResult(GetItemMasterQueryRequestDTO request){
        GetItemMasterQueryResponseDTO response = new GetItemMasterQueryResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GSetup setup = gSetupDAO.getGSetup();
        int max = (int)setup.getMaxRecordCount();
        int maxplus = 0;
        if(max > 0) {
            maxplus = max + 1;
        }
        List<GetItemMasterQueryResponseObject> partNumberList = itemDAO.getItemMasterQueryResult(request, businessUnitList, maxplus);
        if (!partNumberList.isEmpty() && max > 0 && partNumberList.size() > max) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
        }
        Iterator<GetItemMasterQueryResponseObject> iterator = partNumberList.iterator();
        while( iterator.hasNext() ){
            GetItemMasterQueryResponseObject item = iterator.next();
            if( exportLicenseSvc.exportRestricted(item.getPartNumber(), "", Boolean.TRUE) ) {
               iterator.remove(); 
            }
        }
        while (max > 0 && partNumberList.size() > max) {
            partNumberList.remove(max);
        }
        response.setItemMasterList(partNumberList);
        return response;
    }
    
    public SaveItemMasterRequestDTO createOrUpdateItemMaster(SaveItemMasterRequestDTO req) throws IllegalAccessException, InvocationTargetException, SQLException, Exception{
        SaveItemMasterRequestDTO response = new SaveItemMasterRequestDTO();
        GItemMaster request = req.getgItemMaster();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
//        if(!isNullorEmpty(request.getNcType()) && !isNullorEmpty(request.getNcSupplier())){
        if(!isNullorEmpty(request.getBusinessUnit())){
            GItemMaster itemMasterRecord = null;
            long GItemMasterPkTemp = 0;
            if(req.isIsUpdating()){
                itemMasterRecord = itemDAO.getItemMaster(request.getPartNumber(),businessUnitList);
                if(itemMasterRecord == null){
                    response.setMessage("ITEM_MASTER_RECORD_NOT_FOUND");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return response;
                }else{
                    GItemMasterPkTemp = itemMasterRecord.getGItemMasterPk();
//                    request.setRevision(itemMasterRecord.getR);
                }
            }else if(req.isIsCreating()){
                itemMasterRecord = new GItemMaster();
            }
            if(isNullorEmpty(response.getMessage()) && (itemMasterRecord != null)){          

                if(req.isIsCreating()){
                    if(hasValidSnBasedOnSNpattern(request, response)){
                        BeanUtils.copyProperties(request, itemMasterRecord, PropertyHelper.getNullPropertyNames(request));
                        itemMasterRecord.setDateModified(dateUtils.getCurrentDBDate());
                        itemMasterRecord.setWhoModified(userInfo.getLoginId());
                        itemDAO.saveOrUpdateItemMaster(itemMasterRecord, true);
                        itemMasterRecord = itemDAO.getItemMaster(request.getPartNumber(),businessUnitList);
                        GItemMasterPkTemp = itemMasterRecord.getGItemMasterPk();
                        GItemMasterExt itemMasterExt = req.getgItemMasterExt();
                        itemMasterExt.setgItemMasterPk(GItemMasterPkTemp);
                        itemMasterExt.setBusinessUnit(req.getgItemMaster().getBusinessUnit());
                        itemMasterExt.setPartNumber(req.getgItemMaster().getPartNumber());
                        itemDAO.saveOrUpdate(itemMasterExt);
                        response.setgItemMasterExt(itemMasterExt);
                    }
                    else{
                     return response;                   
                    }
                }
                else if(req.isIsUpdating()){
                    if(GItemMasterPkTemp != 0){
                        itemMasterRecord.setGItemMasterPk(GItemMasterPkTemp);
                    }
                    String[] excludedProperties = {"dateModified","itemMakeBoolean","itemBuyBoolean","inspRequiredBoolean","riPlanningRequiredBoolean","itemTypeFullName","isUpdating","isCreating"};
                    boolean canSave = (PropertyHelper.isModified(itemMasterRecord, request, false, excludedProperties));
                    if(canSave){
                        if(hasValidSnBasedOnSNpattern(request, response)){
                            BeanUtils.copyProperties(request, itemMasterRecord, PropertyHelper.getNullPropertyNames(request));
                            itemMasterRecord.setDateModified(dateUtils.getCurrentDBDate());
                            itemMasterRecord.setWhoModified(userInfo.getLoginId());
                            itemDAO.saveOrUpdateItemMaster(itemMasterRecord, false);
                            GItemMasterExt itemMasterExt = req.getgItemMasterExt();
                            itemMasterExt.setgItemMasterPk(GItemMasterPkTemp);
                            itemMasterExt.setBusinessUnit(req.getgItemMaster().getBusinessUnit());
                            itemMasterExt.setPartNumber(req.getgItemMaster().getPartNumber());
                            itemDAO.saveOrUpdate(itemMasterExt);
                            response.setgItemMasterExt(itemMasterExt);
                            this.performItemMasterSynchronization(itemMasterRecord);
                        }
                        else{
                            return response;                   
                        }
                    }
                }
                response.setgItemMaster(itemMasterRecord);
            }
        }else{
            response.setMessage("BUSINESS_UNIT_BLANK");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }
    
    private void performItemMasterSynchronization(GItemMaster currentRecord){
        GBusinessUnit buObj = businessUnitDAO.getGBusinessUnit(currentRecord.getBusinessUnit());
        if("F".equals(buObj.getBuIsMasterBu()) && (buObj.getParentBu() == null || !buObj.getParentBu().equals(buObj.getBusinessUnit())) && "T".equals(buObj.getAllowMassUpdateItemMaster())){
            List<String> businessUnitList = businessUnitService.getChildBusinessUnits(userInfo.getBusinessUnit());
            List<GItemMaster> allItemMasterFromCBU = itemDAO.getItemMasterListFromAllCBUByPn(businessUnitList, currentRecord.getPartNumber());
            if(!isNull(allItemMasterFromCBU)){
                for(GItemMaster itemMaster: allItemMasterFromCBU){
                    itemMaster.setPartGroup(currentRecord.getPartGroup());
                    itemMaster.setInvCode(currentRecord.getInvCode());
                    itemMaster.setDrawingNumber(currentRecord.getDrawingNumber());
                    itemDAO.saveOrUpdateItemMaster(itemMaster, false);
                }
            }
        }
    }
    
    public SaveItemMasterRequestDTO activateDeactivateItemMasterRecord(SaveItemMasterRequestDTO req) throws IllegalAccessException, InvocationTargetException, SQLException, Exception{
        SaveItemMasterRequestDTO response = new SaveItemMasterRequestDTO();
        GItemMaster request = req.getgItemMaster();
        request.setDateModified(dateUtils.getCurrentDBDate());
        request.setWhoModified(userInfo.getLoginId());
        if(req.isIsActivate()){
            request.setRStatus("A");
        }
        else{
            request.setRStatus("I");
        }
        itemDAO.saveOrUpdateItemMaster(request, false);
        return response;
    }
    
    public GetPnToOpeationRelListResponseDTO getPnToOperationByPnList(GetPnToOpeationRelListRequestDTO request){
//        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit()); ?? TODO: BU LIST??
        GetPnToOpeationRelListResponseDTO response = new GetPnToOpeationRelListResponseDTO(); 
        List<GPnToOperation> pnToOperationList =  itemDAO.getPnToOperationByPnList(request.getBusinessUnit(), request.getPartNumber());
        if(!isNull(pnToOperationList)){
            for(GPnToOperation record: pnToOperationList){
                record.setIsNew(Boolean.FALSE);
                record.setIsModified(Boolean.FALSE);
            }
        }
        response.setPnToOperationList(pnToOperationList);
        return response;
    }
    
    public GetAlternatePartListResponseDTO getAlternatePartListByPn(GetAlternatePartListRequestDTO request){
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit()); 
        GetAlternatePartListResponseDTO response = new GetAlternatePartListResponseDTO(); 
        List<GAltItem> altenatePartList =  itemDAO.getAltItemList(businessUnitList, request.getPartNumber(), null, null, null, null, null, null, null);
        response.setgAltnatePartList(altenatePartList);
        return response;
    }
    
    public BaseDTO createOrUpdateOpportunityCount(CreateOrUpdateOpportunityCountRequestDTO request)throws Exception{
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<GPnToOperation> gPnToOperationRequestList =  request.getgPnToOperationList();
        for(GPnToOperation element: gPnToOperationRequestList){
            if(!isNull(element.getIsNew()) && element.getIsNew()){
                if(!isNullorEmpty(element.getOperationCode())){
                    if(element.getOperationCode().contains("%") || element.getOperationCode().contains("_")){
                        response.setMessage("INVALID_OPERATION");
                        return response;
                    }
                    boolean opCodeExists = operationCodeService.doesOperationCodeExist(element.getOperationCode(), businessUnitList);
                    if(!opCodeExists){
                        response.setMessage("INVALID_OPERATION");
                        return response;
                    }
                }
                if(!isNullorEmpty(element.getProcessCode())){
                    if(element.getProcessCode().contains("%") || element.getProcessCode().contains("_")){
                        response.setMessage("INVALID_PROCESS_CODE");
                        return response;
                    }
                    GProcessCodes aRecord = gProcessCodesDAO.getProcessCode(element.getProcessCode(), businessUnitList, null, false);
                    boolean processCodeExist = !isNull(aRecord) && aRecord.getRStatus().equals("A");
                    if(!processCodeExist){
                        response.setMessage("INVALID_PROCESS_CODE");
                        return response;
                    }
                }

                boolean realtionExist = isNewOpportunityCountExist(request.getPartNumber(),element.getOperationCode(), element.getProcessCode(), element.getBusinessUnit(), response);
                if(realtionExist){
                    return response;
                }
            }
            
            if(!isNullorEmpty(element.getEmailTo())){
                if(element.getEmailTo().contains("%") || element.getEmailTo().contains("_")){
                    response.setMessage("INVALID_LOGINID");
                    return response;
                }
                boolean isValidEmailTo = !isNull(businessUnitDAO.getAcIdsBum(element.getEmailTo(), businessUnitList));
                if(!isValidEmailTo){
                    response.setMessage("INVALID_LOGINID");
                    return response;
                }
            }
        }
        
        for(GPnToOperation element: gPnToOperationRequestList){
            if(!isNull(element.getIsNew()) && element.getIsNew()){
                element.setDateModified(dateUtils.getCurrentDBDate());
                if(isNullorEmpty(element.getProcessCode())){
                    element.setProcessCode("N/A");
                }
                itemDAO.createOrUpdateGPnToOperationRecord(element, true);
            }
            else{
                if(!isNull(element.getIsModified()) && element.getIsModified()){
                    element.setDateModified(dateUtils.getCurrentDBDate());
                    itemDAO.createOrUpdateGPnToOperationRecord(element, false);
                }
            }
        }
        
        return response;
    }
    
    public BaseDTO deleteOpportunityCount(CreateOrUpdateOpportunityCountRequestDTO request)throws Exception{
        BaseDTO response = new BaseDTO();
        GPnToOperation record = itemDAO.getPnToOperation( request.getBusinessUnit(),  request.getPartNumber(),  request.getOperationCode(),  request.getProcessCode());
        itemDAO.deleteGPnToOperationRecord(record);
        return response;
    }
    
    private boolean isNewOpportunityCountExist(String partNumber, String operationCode, String processCode, String businessUnit, BaseDTO response){
        boolean isRelationExist = false;
        GPnToOperation result = itemDAO.getPnToOperation( businessUnit,  partNumber,  operationCode,  processCode);
        if(result != null){
            isRelationExist = true;
            response.setMessage("RELATION_EXIST");
        }
        return isRelationExist;
        
    }
    
    private boolean hasValidSnBasedOnSNpattern(GItemMaster gItemMaster, SaveItemMasterRequestDTO response){
        boolean isValid = true;
        if(!isNullorEmpty(gItemMaster.getPatternNumber())){
            if(!isNullorEmpty(gItemMaster.getStartingSerialNumber())){
               isValid = serialNumberRangeService.serialPatternMatch(gItemMaster.getPatternNumber(), gItemMaster.getStartingSerialNumber());
               if(!isValid){
                   response.setMessage("SN_MATCH_PATTERN_FIRST_SN");
               }
            }
            
            if(isValid && !isNullorEmpty(gItemMaster.getLastSerialNumberUsed())){
                isValid = serialNumberRangeService.serialPatternMatch(gItemMaster.getPatternNumber(), gItemMaster.getLastSerialNumberUsed());
                if(!isValid){
                   response.setMessage("SN_MATCH_PATTERN_LAST_SN");
               }
            }
            
            if(isValid && !isNullorEmpty(gItemMaster.getEndingSerialNumber())){
                isValid = serialNumberRangeService.serialPatternMatch(gItemMaster.getPatternNumber(), gItemMaster.getEndingSerialNumber());
                if(!isValid){
                   response.setMessage("SN_MATCH_PATTERN_END_SN");
               }
            }
        }
        return isValid;
        
    }
    
    public SaveItemMasterMassUpdateResponseDTO performMassUpdateForItemMasterData(SaveItemMasterMassUpdateRequestDTO request){
        SaveItemMasterMassUpdateResponseDTO response = new SaveItemMasterMassUpdateResponseDTO();
        List<GItemMaster> reqData = request.getItemMasterList();
        if(!isNull(reqData) && !reqData.isEmpty()){
            for(GItemMaster  itemMaster: reqData){
                if(request.getClearRouteCode().equals("T") && isNullorEmpty(request.getRouteCode())){
                    itemMaster.setRouteCodeSn("");
//                    itemMaster.setRouteNumber(null);
                }
                else if(request.getClearRouteCode().equals("F") && !isNullorEmpty(request.getRouteCode())){
                    itemMaster.setRouteCodeSn(request.getRouteCode());
                    itemMaster.setRouteNumber(request.getRouteNumber());
                }
                
                if(request.getClearPartFamily().equals("T") && isNullorEmpty(request.getPartFamily())){
                    itemMaster.setPartFamily("");
                }
                else if(request.getClearPartFamily().equals("F") && !isNullorEmpty(request.getPartFamily())){
                    itemMaster.setPartFamily(request.getPartFamily());
                    itemMaster.setPatternNumber(request.getSerialPattern());
                }
                
                if(request.getClearPartGroup().equals("T") && isNullorEmpty(request.getPartGroup())){
                    itemMaster.setPartGroup("");
                }
                else if(request.getClearPartGroup().equals("F") && !isNullorEmpty(request.getPartGroup())){
                    itemMaster.setPartGroup(request.getPartGroup());
                }
                
                if(request.getClearCountryCode().equals("T") && isNullorEmpty(request.getCountryCode())){
                    itemMaster.setCountryCode("");
                }
                else if(request.getClearCountryCode().equals("F") && !isNullorEmpty(request.getCountryCode())){
                    itemMaster.setCountryCode(request.getCountryCode());
                }
                
                if(!isNullorEmpty(request.getCotsItem())){
                    itemMaster.setCotsItem(request.getCotsItem());
                } 
            }
            
            itemDAO.massUpdateItemMsater(reqData);
            response.setItemMasterList(reqData);
        }
        else{
            response.setMessage("REQUEST_HAS_EMPTY_DATA");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
       
       return response; 
    }
    
    public FindPartNumberResponseDTO getPartFamilies(FindPartNumberRequestDTO req) throws Exception {
        FindPartNumberResponseDTO response = new FindPartNumberResponseDTO();
        
        List<String> buList = businessUnitService.getBusinessUnitList( req.getBusinessUnit() );
        GSetup setup = gSetupDAO.getGSetup();
        int max = (int)setup.getMaxRecordCount();
        int maxplus = 0;
        if(max > 0) {
            maxplus = max + 1;
        }
        
        List<GItemMaster> res = itemDAO.findPartFamilies(req.getPartNumber(), buList, maxplus);
        if(max > 0 && res.size() > max) {
            res.remove(max);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
        }
        
        response.setgItemMasterList(res);
        
        return response;
    }
    
}
