/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.SupplierAssociatedDocumentsDAO;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierAssociatedDocumentsResponseDTO;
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
public class SupplierAssociatedDocumentsService {
    @Autowired
    SupplierAssociatedDocumentsDAO supplierAssociatedDocumentsDAO;
    
    public List<SupplierAssociatedDocumentsResponseDTO> getSupplierAssociatedDocuments(PortalRequestDTO request) {
        return supplierAssociatedDocumentsDAO.getSupplierAssociatedDocuments(request);
    }
}
