package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SupplierRatingDAO;
import com.tiptech.tipqadatamodel.domain.SrVendorRate;
import com.tiptech.tipqadatamodel.domain.BaseVendorRate;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierRatingDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import java.util.ArrayList;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;

/**
 *
 * @author Rich Werning
 */

@Service(value = "SupplierRatingService")
@Scope("singleton")
public class SupplierRatingService {
    @Autowired
    private SupplierRatingDAO supplierRatingDAO;
    
    /**
     *
     * @param aRequest
     * @return
     */
    public List<SupplierRatingDTO> getSupplierRating(PortalRequestDTO aRequest) {
        long count = 0L;
        List<SupplierRatingDTO> response = new ArrayList();
        List<BaseVendorRate> srVendorRates = supplierRatingDAO.getSupplierRating(EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.SUPPLIER, 
                aRequest.getSupplier(), aRequest.getBusinessUnit(), aRequest.getSiteCode(), aRequest.getActivateSupplierBySiteCode(), 2L);
        srVendorRates.forEach((srVendorRate) -> {
            SupplierRatingDTO responseDTO = new SupplierRatingDTO();
            copyProperties(srVendorRate, responseDTO);
            response.add(responseDTO);
        });
                
        return response;
    }
}
