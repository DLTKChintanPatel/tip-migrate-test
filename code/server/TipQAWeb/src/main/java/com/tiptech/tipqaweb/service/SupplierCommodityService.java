package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.SupplierCommodityDAO;
import com.tiptech.tipqadatamodel.dto.SupplierCommodityRequestDTO;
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
    
    public List<SupplierCommodityResponseDTO> getSupplierCommodityStatus(SupplierCommodityRequestDTO aRequest) {
        return supplierCommodityDAO.getSupplierCommodityStatus(aRequest);
    }
}
