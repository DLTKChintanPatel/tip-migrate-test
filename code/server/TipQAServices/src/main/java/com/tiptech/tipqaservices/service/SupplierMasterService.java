/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SupplierMasterDAO;
import com.tiptech.tipqadatamodel.dto.SupplierListResultDTO;
import com.tiptech.tipqaservices.dto.SupplierListRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierListResponseDTO;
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
    
    
    public SupplierListResponseDTO getSupplierList(SupplierListRequestDTO req){

        List<SupplierListResultDTO> temp = supplierMasterDAO.getSupplierList(req.getBusinessUnit(),req.getQueryRequirements());
        SupplierListResponseDTO response = new SupplierListResponseDTO();
        
        response.setSupplierListResponseDTO(temp);
        
        return response;
    }
    
}
