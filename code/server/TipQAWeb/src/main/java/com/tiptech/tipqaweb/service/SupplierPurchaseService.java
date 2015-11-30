package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.SupplierPurchaseDAO;
import com.tiptech.tipqadatamodel.dto.SupplierPortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPurchaseResponseDTO;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Rich Werning
 */

@Service
@Scope("singleton")
public class SupplierPurchaseService {
    @Autowired
    private SupplierPurchaseDAO supplierPurchaseDAO;
    
    public List<SupplierPurchaseResponseDTO> getSupplierPurchaseOrder(SupplierPortalRequestDTO aRequest) {
        return supplierPurchaseDAO.getSupplierPurchaseOrder(aRequest);
    }
}
