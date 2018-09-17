/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.domain.GAltItem;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GPnToOperation;
import com.tiptech.tipqadatamodel.dto.GItemMasterPartInfoRequestDTO;
import com.tiptech.tipqadatamodel.dto.GItemMasterPartInfoResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetItemMasterQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetItemMasterQueryResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import com.tiptech.tipqaservices.dto.GetAlternatePartListRequestDTO;
import com.tiptech.tipqaservices.dto.GetAlternatePartListResponseDTO;
import com.tiptech.tipqaservices.dto.GetPnToOpeationRelListRequestDTO;
import com.tiptech.tipqaservices.dto.GetPnToOpeationRelListResponseDTO;
import com.tiptech.tipqaservices.dto.ItemMasterGetItemRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterResponseDTO;
import com.tiptech.tipqaservices.dto.SaveItemMasterRequestDTO;
import java.lang.reflect.InvocationTargetException;
import java.sql.SQLException;
import java.util.List;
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
    private ItemDAO itemDAO;

    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private DateUtils dateUtils;

    final static Logger logger = LogManager.getLogger( ItemMasterService.class );

    public ItemMasterResponseDTO getItemMaster ( ItemMasterRequestDTO req ) throws Exception {
        ItemMasterResponseDTO response = new ItemMasterResponseDTO();

        String bu = req.getBusinessUnit();
        if ( StringUtils.isEmpty( bu ) ) {
            bu = userInfo.getBusinessUnit();
        }

        List<String> buList = businessUnitService.getBusinessUnitList( req.getBusinessUnit() );

        GItemMaster item = itemDAO.getItemMaster( req.getPartNumber(), buList );
        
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
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        GetItemMasterQueryResponseDTO response = itemDAO.getItemMasterQueryResult(request, businessUnitList);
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
                    return req;
                }else{
                    GItemMasterPkTemp = itemMasterRecord.getGItemMasterPk();
//                    request.setRevision(itemMasterRecord.getR);
                }
            }else if(req.isIsCreating()){
                itemMasterRecord = new GItemMaster();
            }
            if(isNullorEmpty(req.getMessage()) && (itemMasterRecord != null)){          

                if(req.isIsCreating()){
                    BeanUtils.copyProperties(request, itemMasterRecord, PropertyHelper.getNullPropertyNames(request));
                    //                this.initializeOrUpdateItemMaster(request, itemMasterRecord);
                    itemMasterRecord.setDateModified(dateUtils.getCurrentDBDate());
                    itemMasterRecord.setWhoModified(userInfo.getLoginId());
                    itemDAO.saveOrUpdateItemMaster(itemMasterRecord, true);
                }
                else if(req.isIsUpdating()){
                    if(GItemMasterPkTemp != 0){
                        itemMasterRecord.setGItemMasterPk(GItemMasterPkTemp);
                    }
                    String[] excludedProperties = {"dateModified","itemMakeBoolean","itemBuyBoolean","inspRequiredBoolean","riPlanningRequiredBoolean","itemTypeFullName","isUpdating","isCreating"};
                    boolean canSave = (PropertyHelper.isModified(itemMasterRecord, request, false, excludedProperties));
                    if(canSave){
                        BeanUtils.copyProperties(request, itemMasterRecord, PropertyHelper.getNullPropertyNames(request));
                        itemMasterRecord.setDateModified(dateUtils.getCurrentDBDate());
                        itemMasterRecord.setWhoModified(userInfo.getLoginId());
                        itemDAO.saveOrUpdateItemMaster(itemMasterRecord, false);
                    }
                }
                response.setgItemMaster(itemMasterRecord);
            }
        }else{
            response.setMessage("BUSINESS_UNIT_BLANK");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return req;
    }
    
    public SaveItemMasterRequestDTO deleteItemMasterRecord(SaveItemMasterRequestDTO req) throws IllegalAccessException, InvocationTargetException, SQLException, Exception{
        SaveItemMasterRequestDTO response = new SaveItemMasterRequestDTO();
        GItemMaster request = req.getgItemMaster();
        request.setDateModified(dateUtils.getCurrentDBDate());
        request.setWhoModified(userInfo.getLoginId());
        request.setRStatus("I");
        itemDAO.saveOrUpdateItemMaster(request, false);
        return response;
    }
    
    public GetPnToOpeationRelListResponseDTO getPnToOperationByPnList(GetPnToOpeationRelListRequestDTO request){
//        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit()); ?? TODO: BU LIST
        GetPnToOpeationRelListResponseDTO response = new GetPnToOpeationRelListResponseDTO(); 
        List<GPnToOperation> pnToOperationList =  itemDAO.getPnToOperationByPnList(request.getBusinessUnit(), request.getPartNumber());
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
}
