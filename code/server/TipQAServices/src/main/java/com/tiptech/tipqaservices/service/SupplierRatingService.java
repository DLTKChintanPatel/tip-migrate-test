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
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.BaseSupplierRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierRatingCurrentRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierRatingHistoryRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierRatingListDTO;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.List;
import org.apache.maven.shared.utils.StringUtils;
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
        SupplierRatingDTO response = new SupplierRatingDTO();
        if ( request.isManageSupplierBySiteCode() && StringUtils.isEmpty(request.getSiteCode()) ) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage("MANAGE_BY_SITE_ERR");
            return response;
        }
        SupplierMonthlyResultRequestDTO monthlyResultRequest = new SupplierMonthlyResultRequestDTO();
        
        List<String> supList = new ArrayList();
        if ( !StringHelper.isNullorEmpty(request.getSupplierNumber()) ) {
            supList.add(request.getSupplierNumber());
        }
        monthlyResultRequest.setSupplier(supList);
        monthlyResultRequest.setBusinessUnit(request.getBusinessUnit());
        monthlyResultRequest.setSiteCode(request.getSiteCode());
        
        List<SupplierRating> ratingResponse = supplierRatingDAO.getSupplierRating(SUPPLIER_PERFORMANCE_BY_CALC_TYPE.SUPPLIER, monthlyResultRequest, request.isManageSupplierBySiteCode());
        if(ratingResponse == null){
            //Get MBU ratings if local BU rating is null
                monthlyResultRequest.setBusinessUnit(request.getMasterBusinessUnit());
            ratingResponse = supplierRatingDAO.getSupplierRating(SUPPLIER_PERFORMANCE_BY_CALC_TYPE.SUPPLIER, monthlyResultRequest, request.isManageSupplierBySiteCode());
        }
        if(ratingResponse.size() > 0){
            SupplierRating currentRating = ratingResponse.get(0);
            PropertyHelper.copyProperties(currentRating, response);
        }
        return response;
    }

    public SupplierRatingListDTO getRatingHistory(SupplierRatingHistoryRequestDTO request){
        SupplierRatingListDTO response = new SupplierRatingListDTO();
        if ( request.isManageSupplierBySiteCode() && StringUtils.isEmpty(request.getSiteCode()) ) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage("MANAGE_BY_SITE_ERR");
            return response;
        }
        SupplierMonthlyResultRequestDTO monthlyResultRequest = new SupplierMonthlyResultRequestDTO();
        List<SupplierRatingDTO> historyList = new ArrayList<>();
        
        List<String> supList = new ArrayList();
        if ( !StringHelper.isNullorEmpty(request.getSupplier()) ) {
            supList.add(request.getSupplier());
        }
        monthlyResultRequest.setSupplier(supList);
        monthlyResultRequest.setBusinessUnit(request.getBusinessUnit());
        monthlyResultRequest.setSiteCode(request.getSiteCode());
        List<SupplierRating> ratingResponse = supplierRatingDAO.getSupplierRating(SUPPLIER_PERFORMANCE_BY_CALC_TYPE.SUPPLIER, monthlyResultRequest, request.isManageSupplierBySiteCode());
        for(SupplierRating supplierRating : ratingResponse){
            SupplierRatingDTO ratingDTO = new SupplierRatingDTO();
            PropertyHelper.copyProperties(supplierRating, ratingDTO);
            updateRiPercentages(ratingDTO);
            historyList.add(ratingDTO);
        }

        
        response.setSupplierRatingList(historyList);

        return response;
    }

    private BigDecimal calcPercentage(BigDecimal total, BigDecimal value) {
        BigDecimal percentage = BigDecimal.ZERO;
        BigDecimal pct = new BigDecimal(100);
        if(total != null && value != null){
            if (value.compareTo(BigDecimal.ZERO) > 0 && total.compareTo(BigDecimal.ZERO) > 0) {
              percentage = value.divide(total, 2, RoundingMode.HALF_UP);
              percentage = percentage.multiply(pct);
              percentage.setScale(2, BigDecimal.ROUND_HALF_UP);
            }
        }
        return percentage;
    }

    private BigDecimal calcOnTime(BigDecimal total, BigDecimal value1, BigDecimal value2) {
        BigDecimal calcTotal;
        value1 = (value1 == null)? BigDecimal.ZERO : value1;
        value2 = (value2 == null)? BigDecimal.ZERO : value2;
        total = (total == null)? BigDecimal.ZERO : total;
        calcTotal = value1.add(value2);
        calcTotal = total.subtract(calcTotal);
        return calcPercentage(total, calcTotal);
    }

    public void updateRiPercentages(SupplierRatingDTO ratingDTO) {
        ratingDTO.setQtyPercentEarly(calcPercentage(ratingDTO.getPiecesTotal(), ratingDTO.getPiecesEarly()));
        ratingDTO.setQtyPercentLate(calcPercentage(ratingDTO.getPiecesTotal(), ratingDTO.getPiecesLate()));
        ratingDTO.setQtyPercentOnTime(calcOnTime(ratingDTO.getPiecesTotal(), ratingDTO.getPiecesLate(), ratingDTO.getPiecesEarly()));
        
        ratingDTO.setLotPercentEarly(calcPercentage(ratingDTO.getLotTotal(), ratingDTO.getLotEarly()));
        ratingDTO.setLotPercentLate(calcPercentage(ratingDTO.getLotTotal(), ratingDTO.getLotLate()));
        ratingDTO.setLotPercentOnTime(calcOnTime(ratingDTO.getLotTotal(), ratingDTO.getLotLate(), ratingDTO.getLotEarly()));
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
