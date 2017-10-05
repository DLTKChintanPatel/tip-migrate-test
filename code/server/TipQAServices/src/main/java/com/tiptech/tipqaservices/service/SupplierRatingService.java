package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SupplierRatingDAO;
import com.tiptech.tipqadatamodel.domain.SrVendorRate;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierRatingDTO;
import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import com.tiptech.tipqaservices.dto.CurrentRatingRequestDTO;
import java.util.ArrayList;
import java.util.List;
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
    
    public SupplierRatingDTO getCurrentRating(CurrentRatingRequestDTO request){
        SupplierRatingDTO response = supplierRatingDAO.getCurrentRatingBySupplier(request.getSupplier(), request.getSiteCode(), request.getBusinessUnit(), request.isManageBySiteCode());
        if(response == null){
            //Get MBU ratings if local BU rating is null
            response = supplierRatingDAO.getCurrentRatingBySupplier(request.getSupplier(), request.getSiteCode(), request.getMasterBusinessUnit(), request.isManageBySiteCode());
        }
        return response; 
    }
}
