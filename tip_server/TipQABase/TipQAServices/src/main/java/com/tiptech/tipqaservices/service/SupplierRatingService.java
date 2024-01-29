package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SupplierRatingDAO;
import com.tiptech.tipqadatamodel.domain.SrVendorRate;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierRatingDTO;
import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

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
        if(isNull(aRequest)){
            throw new IllegalArgumentException(objToString(aRequest, PortalRequestDTO.class));            
        }
        long count = 0L;
        List<SupplierRatingDTO> response = new ArrayList();
        List<SrVendorRate> srVendorRates = supplierRatingDAO.getSupplierRating(aRequest.getSupplier(), 
                aRequest.getBusinessUnit(), aRequest.getSiteCode(), aRequest.getActivateSupplierBySiteCode(), 2L);
        srVendorRates.forEach((srVendorRate) -> {
            SupplierRatingDTO responseDTO = new SupplierRatingDTO();
            copyProperties(srVendorRate, responseDTO);
            response.add(responseDTO);
        });
                
        return response;
    }
}
