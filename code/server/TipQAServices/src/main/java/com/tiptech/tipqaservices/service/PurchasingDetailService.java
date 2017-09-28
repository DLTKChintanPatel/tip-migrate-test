/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.ExportLicenseDAO;
import com.tiptech.tipqadatamodel.dao.PurchasingDetailDAO;
import com.tiptech.tipqadatamodel.dao.RiSetupDAO;
import com.tiptech.tipqadatamodel.domain.PurchasingDetailMassUpdatePo;
import com.tiptech.tipqadatamodel.domain.RiSetup;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailMassUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailMassUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailResponseDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailClauseCreateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailClauseCreateResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailClauseDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailClauseDeleteResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailClauseListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailClauseListResponseDTO;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "PurchasingDetailService")
@Scope("singleton")
public class PurchasingDetailService {

    final static Logger logger = LogManager.getLogger(ItemMasterService.class);
    
    @Autowired
    private ExportLicenseDAO exportLicenseDAO;
    
    @Autowired
    private PurchasingDetailDAO purchasingDetailDao;
    
    @Autowired
    private RiSetupDAO riSetupDao;
    
    public List<PurchasingDetailListResponseDTO> getPurchasingDetailList(PurchasingDetailListRequestDTO request) throws Exception{
        
        List<PurchasingDetailListResponseDTO> response;
        
        Boolean allowProprietary = exportLicenseDAO.getAllowPropAttachments(request.getLoginId(), 
                request.getBusinessUnit(), request.getMasterBusinessUnit());
        
        response = purchasingDetailDao.getPuchasingDetailList(request, allowProprietary); 
        
        return response;      
        
    }
    
    public PurchasingDetailResponseDTO getPurchasingDetail(PurchasingDetailRequestDTO request) throws Exception{
        
        PurchasingDetailResponseDTO response = new PurchasingDetailResponseDTO();
        
        response.setClauses(purchasingDetailDao.getPuchasingDetailClause(request.getPoNumber(), request.getPoLine(), 
                    request.getBusinessUnit(), request.getMasterBusinessUnit()));
        response.setReceipts(purchasingDetailDao.getPuchasingDetailReceipts(request.getPoNumber(), request.getPoLine(), 
                    request.getBusinessUnit()));
        response.setShipments(purchasingDetailDao.getPuchasingDetailShipment(request.getPoNumber(), request.getPoLine(),
                    request.getReleaseNumber(), request.getBusinessUnit()));
       
        return response;      
        
    }
    
    public List<PurchasingDetailClauseListResponseDTO> getPurchasingDetailClauseCodeList(PurchasingDetailClauseListRequestDTO request) throws Exception{
        
        List<PurchasingDetailClauseListResponseDTO> response;
        
        response = purchasingDetailDao.getClauseCodes(request.getBusinessUnit(), request.getMasterBusinessUnit()); 
        
        return response;      
        
    }
    public PurchasingDetailClauseCreateResponseDTO createPurchasingDetailClause(PurchasingDetailClauseCreateRequestDTO request) {
        
        PurchasingDetailClauseCreateResponseDTO response = new PurchasingDetailClauseCreateResponseDTO();
        
        response.loadResponse(purchasingDetailDao.createClause(request.getBusinessUnit(), request.getPoNumber(), request.getPoLine(), request.getClauseCode(), request.getOrigBusinessUnit()));
        
        return response;
        
    }
    
    public PurchasingDetailClauseDeleteResponseDTO deletePurchasingDetailClause(PurchasingDetailClauseDeleteRequestDTO request) {
        
        PurchasingDetailClauseDeleteResponseDTO response = new PurchasingDetailClauseDeleteResponseDTO();
        
        response.setCompleted(purchasingDetailDao.deleteClause(request.getRiPoLineItemClausePk()));
        
        return response;
        
    }
    
    public PurchasingDetailMassUpdateResponseDTO processPurchasingDetailMassUpdate(PurchasingDetailMassUpdateRequestDTO request) throws Exception{
        PurchasingDetailMassUpdateResponseDTO response = new PurchasingDetailMassUpdateResponseDTO();
        
        //This call gets the RI Setup record with the highest revision
        RiSetup riSetup = riSetupDao.getSiConfig(request.getBusinessUnit());
        
        String validatePoInspRequired = riSetup.getPoInspRequiredValidate();
        
        List<PurchasingDetailMassUpdatePo> purchasingDetailRecords = request.getPurchasingDetailRecords();
        
        String failedRecordMessage = "";
        
        for (PurchasingDetailMassUpdatePo poRecord : purchasingDetailRecords){
            boolean updateRouteCode = !StringHelper.isNullorEmpty(request.getNewRouteCode()) &&
                    !request.getNewRouteCode().equals(poRecord.getRouteCode());
            boolean updateInspRequired = !StringHelper.isNullorEmpty(request.getNewInspRequired()) &&
                    !request.getNewInspRequired().equals(poRecord.getInspRequired());
            if (updateInspRequired) {
                if (!"N".equals(validatePoInspRequired)){
                    boolean existingRiRecords = purchasingDetailDao.checkForExistingReceivers(poRecord.getPoNumber(), poRecord.getPoLine(),
                            poRecord.getReleaseNumber(), poRecord.getBusinessUnit());
                    updateInspRequired = !existingRiRecords;
                }
                if (!updateInspRequired){
                    failedRecordMessage = failedRecordMessage + "PO Number = " + poRecord.getPoNumber() + " PO Line Number = " +
                            poRecord.getPoLine().toString() + " Release Number = " + poRecord.getReleaseNumber().toString() +
                            " Business Unit = " + poRecord.getBusinessUnit() + "\r\n";
                }
            }
            
            //only update records if there is something to update
            if (updateRouteCode || updateInspRequired){
                purchasingDetailDao.massUpdatePoLineRecord(poRecord, request.getLoginId(), request.getNewRouteCode(),
                        request.getNewInspRequired(), updateInspRequired, updateRouteCode);
                if ("T".equals(riSetup.getActivatePurchOutbound())){
                    purchasingDetailDao.processPurchasingOutbound(poRecord, request.getNewInspRequired());
                }
                if ("T".equals(request.getActivateOutboundPoRouting())){
                    purchasingDetailDao.processRoutingOutbound(poRecord.getPoNumber(), poRecord.getPoLine(), poRecord.getBusinessUnit());
                }                
            }        
        }
        
        response.setPreventedRecordsMessage(failedRecordMessage);
        
        return response;
        
        
    }
}
