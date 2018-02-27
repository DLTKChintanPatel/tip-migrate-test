package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SupplierCommodityDAO;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierCommodityResponseDTO;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import java.util.List;
import static java.util.Objects.isNull;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Rich Werning
 */

@Service(value = "SupplierCommodityService")
@Scope("singleton")
public class SupplierCommodityService {
    @Autowired
    private SupplierCommodityDAO supplierCommodityDAO;
    
    public List<SupplierCommodityResponseDTO> getSupplierCommodityStatus(PortalRequestDTO aRequest) {
        if(isNull(aRequest)){
            throw new IllegalArgumentException(objToString(aRequest, PortalRequestDTO.class));
        }
        return supplierCommodityDAO.getSupplierCommodityStatus(aRequest);
    }
}
