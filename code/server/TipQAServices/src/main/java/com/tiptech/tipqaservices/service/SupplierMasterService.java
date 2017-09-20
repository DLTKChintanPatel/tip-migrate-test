/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SupplierMasterDAO;
import com.tiptech.tipqadatamodel.dao.SupplierRecoveryDAO;
import com.tiptech.tipqadatamodel.dto.SupplierBySiteCodeDTO;
import com.tiptech.tipqadatamodel.dto.SupplierListResultDTO;
import com.tiptech.tipqadatamodel.dto.SupplierRecoveryDetails;
import com.tiptech.tipqadatamodel.dto.SupplierRecoveryList;
import com.tiptech.tipqaservices.dto.SupplierBySiteCodeRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierBySiteCodeResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierListRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierListResponseDTO;
<<<<<<< HEAD
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.dto.CaCreateOrUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.SmCreateOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.SmCreateOrUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.SubtierSupplierResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
=======
import com.tiptech.tipqaservices.dto.SupplierRecoveryRequestDTO;
>>>>>>> f9590dcada0b6faf140c38051e30d2d9ce190ed5
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author rs
 */

@Service(value = "SupplierMasterService")
@Scope("singleton")
public class SupplierMasterService {
    
    final static Logger logger = LogManager.getLogger(SupplierMasterService.class);
    
    @Autowired
    private SupplierMasterDAO supplierMasterDAO;
    
    @Autowired
<<<<<<< HEAD
    private GVendorDAO gVendorDAO;

    @Autowired 
    MemoService memoService;
    
    @Autowired
    DateUtils dateUtils;
=======
    private SupplierRecoveryDAO supplierRecoveryDAO;
    
>>>>>>> f9590dcada0b6faf140c38051e30d2d9ce190ed5
    
    public SupplierListResponseDTO getSupplierList(SupplierListRequestDTO req){
        
        SupplierBySiteCodeDTO siteCode = supplierMasterDAO.getSupplierBySiteCode(req.getBusinessUnit());

        List<SupplierListResultDTO> temp = supplierMasterDAO.getSupplierList(req.getBusinessUnit(),siteCode.getParentBU(),req.getQueryRequirements());
        
        for(SupplierListResultDTO result : temp){
            if(result.getBusinessUnit().equals(req.getBusinessUnit()))
            {
                result.setIsSupplierViewOnly(false);
            }
            else{
                result.setIsSupplierViewOnly(true);
            }
            
        }
        
        
        SupplierListResponseDTO response = new SupplierListResponseDTO();
        
        response.setSupplierListResponseDTO(temp);
        response.setBusinessUnit(req.getBusinessUnit());
        response.setActivateSupplierBySiteCode(siteCode.getActivateSupplierBySiteCode());
        
        
        return response;
    }
    
    public SupplierBySiteCodeResponseDTO getSupplierBySiteCode(SupplierBySiteCodeRequestDTO req){
        SupplierBySiteCodeResponseDTO siteCode = new SupplierBySiteCodeResponseDTO();
        SupplierBySiteCodeDTO  temp = supplierMasterDAO.getSupplierBySiteCode(req.getBusinessUnit());
        siteCode.setGetSupplierBySiteCode(temp.getActivateSupplierBySiteCode());
        return siteCode;
        
    }
    
<<<<<<< HEAD
    public SmCreateOrUpdateResponseDTO createOrUpdate (SmCreateOrUpdateRequestDTO request)throws Exception {
        
        SmCreateOrUpdateResponseDTO response = new SmCreateOrUpdateResponseDTO();
        
        boolean isSuccess = false;
        boolean canSave = false;
        
        GVendor smRecord = null;
        GVendor originalSmRecord = new GVendor();
        
        if("T".equalsIgnoreCase(request.getIsSmUpdating())){
            smRecord = gVendorDAO.getGVendor(request.getSupplier(), request.getBusinessUnit());
            BeanUtils.copyProperties(smRecord, originalSmRecord);
            this.updateSmMemoText(request);
            if(smRecord == null){
              response.setMessage("VENDOR_NOT_FOUND");
              response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
        }else if("T".equalsIgnoreCase(request.getIsSmCreating())){
            smRecord = new GVendor(); 
            canSave = true;
        }
        
        if("T".equalsIgnoreCase(request.getIsSmUpdating()) || "T".equalsIgnoreCase(request.getIsSmCreating()) && StringHelper.isNullorEmpty(response.getMessage())){
            //BeanUtils.copyProperties(request, smRecord);
            this.mapRequestToGVendor(request, smRecord);
            //this.initializeOrUpdateSM(request, smRecord);
                if("T".equalsIgnoreCase(request.getIsSmUpdating())){
                    String[] excludedProperties = {"isCommentsRevised"};
                    canSave = (PropertyHelper.isModified(originalSmRecord, smRecord, false, excludedProperties) || 
                               ("T".equalsIgnoreCase(request.getIsCommentsRevised())));
                }
                // Insert/update record into CORRECT/history table.
                if(canSave){
                    isSuccess = gVendorDAO.updateSmRecord(smRecord);
                    if(isSuccess){
                        response.setSmRecord(smRecord);
                    }
                }else{
                    response.setSmRecord(originalSmRecord);
                }
                 
            }
        response.setIsSuccess(isSuccess);
        return response;
    }
    
        private void initializeOrUpdateSM(SmCreateOrUpdateRequestDTO req, GVendor smRecord){
        
            if("T".equalsIgnoreCase(req.getIsSmCreating())){
                smRecord.setBusinessUnit(req.getBusinessUnit());
                smRecord.setSupplierMtsn(new Long(0)); 
            }
        }

        private void updateSmMemoText(SmCreateOrUpdateRequestDTO smRecord) {
        if(smRecord.getIsCommentsRevised().equalsIgnoreCase("T")){
            smRecord.setSupplierMtsn(memoService.saveMemo("SR", smRecord.getBusinessUnit(), smRecord.getComments(), smRecord.getSupplierMtsn()));  
        }
    }
    
        private void mapRequestToGVendor( SmCreateOrUpdateRequestDTO req, GVendor smRecord ) {
            smRecord.setVNumber(req.getSupplier());
            smRecord.setVName(req.getSupplierName());
            smRecord.setVStatus(req.getMRP_Status());
            smRecord.setParentVNumber(req.getParentSupplierID());
            smRecord.setVLastRec(req.getLastReceipt());
            smRecord.setVType(req.getSupplierType());
            smRecord.setPoYrToDateAmt(req.getPoYearToDate());
            smRecord.setPrevsYrPoTotalAmt(req.getPreviousYearPOTotal());
            smRecord.setAppliesToFracas(req.getAppliesToFRACAS());
            smRecord.setToolMfgOnly(req.getSupplierLimitedToToolManufacturing());
            smRecord.setBusinessUnit(req.getBusinessUnit());
            smRecord.setSrCategory(req.getSrCategory());
            smRecord.getSubtierType(req.getSubtierType());
            smRecord.setDateLastLogin(req.getDateSupplierLastLoggedIn());
            smRecord.setPymntYrToDateAmt(req.getPaymentYearToDate());
            smRecord.setSupplierMtsn(req.getSupplierMtsn());
            smRecord.setSupplierStatus(req.getSupplierStatus());
    }
    
    public SubtierSupplierResponseDTO getSupplierSubtiers(SupplierListRequestDTO req){
        
        List<String> temp = gVendorDAO.getSubtierSuppliers(req.getSupplierNumber(),req.getSiteCode(), req.getBusinessUnit());
        
        SubtierSupplierResponseDTO response = new SubtierSupplierResponseDTO();
        
        response.setSubtierSuppliers(temp);
=======
    public SupplierRecoveryList getSupplierRecoveryList(SupplierRecoveryRequestDTO req){
        SupplierRecoveryList response = new SupplierRecoveryList();
        List<SupplierRecoveryDetails> supRecovery = supplierRecoveryDAO.getSupplierRecoveryList(req.getSupplierNumber(), req.getCaNumber(), req.getReferenceDocument(), req.getDocumentType(), req.getBusinessUnit());
        response.setSupplierRecovery(supRecovery); 
>>>>>>> f9590dcada0b6faf140c38051e30d2d9ce190ed5
        return response;
    }
    
}
