package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.SupplierCommodityDAO;
import com.tiptech.tipqadatamodel.dto.SupplierPortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierCommodityResponseDTO;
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
public class SupplierCommodityService {
    @Autowired
    private SupplierCommodityDAO supplierCommodityDAO;
    
    public List<SupplierCommodityResponseDTO> getSupplierCommodityStatus(SupplierPortalRequestDTO aRequest) {
        return supplierCommodityDAO.getSupplierCommodityStatus(aRequest);
    }
}
