/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.SupplierApprovalDAO;
import com.tiptech.tipqadatamodel.dto.SupplierPortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierApprovalResponseDTO;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author lgh
 */

@Service
@Scope("singleton")
public class SupplierApprovalService {
    @Autowired
    private SupplierApprovalDAO supplierApprovalDAO;
    
    public List<SupplierApprovalResponseDTO> getSupplierApprovalHistory(SupplierPortalRequestDTO aRequest) {
        return supplierApprovalDAO.getSupplierApprovalHistory(aRequest);
    }
}
