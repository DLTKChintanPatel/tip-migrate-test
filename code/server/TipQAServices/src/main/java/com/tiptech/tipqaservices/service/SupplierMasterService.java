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
import com.tiptech.tipqaservices.dto.SupplierRecoveryRequestDTO;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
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
    private SupplierRecoveryDAO supplierRecoveryDAO;
    
    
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
    
    public SupplierRecoveryList getSupplierRecoveryList(SupplierRecoveryRequestDTO req){
        SupplierRecoveryList response = new SupplierRecoveryList();
        List<SupplierRecoveryDetails> supRecovery = supplierRecoveryDAO.getSupplierRecoveryList(req.getSupplierList(), req.getCaNumberList(), req.getReferenceDocumentList(), req.getDocTypeLIst(), req.getBusinessUnit());
        response.setSupplierRecovery(supRecovery); 
        return response;
    }
    
}
