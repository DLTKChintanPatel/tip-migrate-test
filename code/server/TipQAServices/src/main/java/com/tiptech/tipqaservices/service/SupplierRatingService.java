package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SupplierRatingDAO;
import com.tiptech.tipqadatamodel.domain.SrVendorRate;
import com.tiptech.tipqadatamodel.domain.SupplierRating;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierMonthlyResultRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierRatingDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import com.tiptech.tipqaservices.dto.BaseSupplierRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierRatingCurrentRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierRatingHistoryRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierRatingListDTO;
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

    public SupplierRatingDTO getCurrentRating(BaseSupplierRequestDTO request){
        SupplierMonthlyResultRequestDTO monthlyResultRequest = new SupplierMonthlyResultRequestDTO();
        SupplierRatingDTO response = new SupplierRatingDTO();

        monthlyResultRequest.setSupplier(request.getSupplierNumber());
        monthlyResultRequest.setBusinessUnit(request.getBusinessUnit());
        monthlyResultRequest.setSiteCode(request.getSiteCode());

        List<SupplierRating> ratingResponse = supplierRatingDAO.getSupplierRating(SUPPLIER_PERFORMANCE_BY_CALC_TYPE.SUPPLIER, monthlyResultRequest);
        if(ratingResponse == null){
            //Get MBU ratings if local BU rating is null
                monthlyResultRequest.setBusinessUnit(request.getMasterBusinessUnit());
            ratingResponse = supplierRatingDAO.getSupplierRating(SUPPLIER_PERFORMANCE_BY_CALC_TYPE.SUPPLIER, monthlyResultRequest);
        }
        if(ratingResponse.size() > 0){
            SupplierRating currentRating = ratingResponse.get(0);
            PropertyHelper.copyProperties(currentRating, response);
        }
        return response;
    }

    public SupplierRatingListDTO getRatingHistory(SupplierRatingHistoryRequestDTO request){
        SupplierMonthlyResultRequestDTO monthlyResultRequest = new SupplierMonthlyResultRequestDTO();
        List<SupplierRatingDTO> historyList = new ArrayList<>();

        monthlyResultRequest.setSupplier(request.getSupplier());
        monthlyResultRequest.setBusinessUnit(request.getBusinessUnit());

        List<SupplierRating> ratingResponse = supplierRatingDAO.getSupplierRating(SUPPLIER_PERFORMANCE_BY_CALC_TYPE.SUPPLIER, monthlyResultRequest);

        for(SupplierRating supplierRating : ratingResponse){
            SupplierRatingDTO ratingDTO = new SupplierRatingDTO();
            PropertyHelper.copyProperties(supplierRating, ratingDTO);
            historyList.add(ratingDTO);
        }

        SupplierRatingListDTO response = new SupplierRatingListDTO();
        response.setSupplierRatingList(historyList);

        return response;
    }

//    public List<SupplierRatingDTO> getSupplierRating(PortalRequestDTO aRequest) {
//        long count = 0L;
//        List<SupplierRatingDTO> response = new ArrayList();
//        List<SrVendorRate> srVendorRates = supplierRatingDAO.getSupplierRating(aRequest.getSupplier(),
//                aRequest.getBusinessUnit(), aRequest.getSiteCode(), aRequest.getActivateSupplierBySiteCode(), 2L);
//        srVendorRates.forEach((srVendorRate) -> {
//            SupplierRatingDTO responseDTO = new SupplierRatingDTO();
//            copyProperties(srVendorRate, responseDTO);
//            response.add(responseDTO);
//        });
//        return response;
//    }

//    public SupplierRatingDTO getCurrentRating(SupplierRatingCurrentRequestDTO request){
//        SupplierRatingDTO response = supplierRatingDAO.getCurrentRatingBySupplier(request.getSupplier(), request.getSiteCode(), request.getBusinessUnit(), request.isManageBySiteCode());
//        if(response == null){
//            //Get MBU ratings if local BU rating is null
//            response = supplierRatingDAO.getCurrentRatingBySupplier(request.getSupplier(), request.getSiteCode(), request.getMasterBusinessUnit(), request.isManageBySiteCode());
//        }
//        return response;
//    }

}
