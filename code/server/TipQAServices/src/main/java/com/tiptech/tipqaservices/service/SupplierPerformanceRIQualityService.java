/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.SrSetupDAO;
import com.tiptech.tipqadatamodel.dao.SupplierPerformanceRIQualityDAO;
import com.tiptech.tipqadatamodel.dao.SupplierRIQualityResponseDTO;
import com.tiptech.tipqadatamodel.domain.SpQuality;
import com.tiptech.tipqadatamodel.domain.SpRIQuality;
import com.tiptech.tipqadatamodel.domain.SpRatingResult;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.math.BigDecimal;
import java.util.Date;
import java.util.List;
import java.util.Objects;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author mob
 */
@Service(value = "SupplierPerformanceRIQualityService")
@Scope("singleton")
public class SupplierPerformanceRIQualityService {
    
    final static Logger logger = LogManager.getLogger(SupplierPerformanceRIQualityService.class);
    
    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    @Autowired
    SrSetupDAO srSetupDao;
    
    @Autowired
    private SupplierPerformanceRIQualityDAO supplierPerformanceRUQualityDAO;
    
    @Autowired
    private SupplierPerformanceReceivingService supplierPerformanceReceivingService;
    
    public List<SupplierRIQualityResponseDTO> getSupplierRIQualityRecords(SupplierPerformanceRequestDTO request, 
            SrSetup srSetup, List<String> childBusinessUnitList, List<String> businessUnitMBUList,
            Date startDateOfMonth, Date endDateOfMonth) {
        
        List<SupplierRIQualityResponseDTO> resultList = supplierPerformanceRUQualityDAO.getSupplierRIQualityRecords(
             request, srSetup, childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth);
        
        return resultList;
    }
    
    private void calculateRIQualityResult(SrSetup srSetup, SpRIQuality riQualityRating, 
            List<SupplierRIQualityResponseDTO> riQualityList) {
        
        SpQuality qualityPieces = riQualityRating.getQualityPieces();
        SpQuality qualityLots = riQualityRating.getQualityLots();

        //Pieces Qty Accepted = Sum of qtyAccepted in riQualityList (List<SupplierRIQualityResponseDTO>)
        qualityPieces.setQtyAccepted(riQualityList.stream()
                                    .map(SupplierRIQualityResponseDTO::getQtyAccepted)
                                    .reduce(BigDecimal.ZERO, BigDecimal::add));
        
        //Pieces Qty Rejected = Sum of qtyRejected in riQualityList (List<SupplierRIQualityResponseDTO>)
        qualityPieces.setQtyRejected(riQualityList.stream()
                                    .map(SupplierRIQualityResponseDTO::getQtyRejected)
                                    .reduce(BigDecimal.ZERO, BigDecimal::add));
        
        qualityPieces.calculate();

        //Lots Qty Total = size of riQualityList (List<SupplierRIQualityResponseDTO>) with qtyAccepted > 0
        qualityLots.setQtyAccepted(new BigDecimal(riQualityList.stream()
                                    .map(SupplierRIQualityResponseDTO::getQtyAccepted)
                                    .filter(q -> q.compareTo(BigDecimal.ONE) > 0)
                                    .count()));
        
//        qualityLots.setQtyAccepted(new BigDecimal(riQualityList.stream().count()));
        
//        qualityPieces.setQtyAccepted(riQualityList.stream()
//                                    .map(SupplierRIQualityResponseDTO::getQtyAccepted)
//                                    .filter(q -> q.compareTo(BigDecimal.ONE) > 0)
//                                    .reduce(BigDecimal.ZERO, BigDecimal::add));

        //Lots Qty Total = size of riQualityList (List<SupplierRIQualityResponseDTO>) with qtyRejected > 0
        qualityLots.setQtyRejected(new BigDecimal(riQualityList.stream()
                                    .map(SupplierRIQualityResponseDTO::getQtyRejected)
                                    .filter(q -> q.compareTo(BigDecimal.ONE) > 0)
                                    .count()));
        
        qualityLots.calculate();

        
        
        
        if ((qualityPieces.getResult().compareTo(BigDecimal.ZERO) > 0) || (qualityLots.getResult().compareTo(BigDecimal.ZERO) > 0)){
            riQualityRating.setWeightPieces(new BigDecimal(srSetup.getRiWeightPieces()));
            riQualityRating.setWeightLots(new BigDecimal(srSetup.getRiWeightLots()));
            riQualityRating.calculate(qualityPieces.getResult(), qualityLots.getResult());
        }
        
    }

    public List<SupplierRIQualityResponseDTO> calculateReceivingQuality(EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType,
            SupplierPerformanceRequestDTO request, SrSetup srSetup, SpRatingResult spSupplierRatingResult,
            List<String> childBusinessUnitList, List<String> businessUnitMBUList,
            Date startDateOfMonth, Date endDateOfMonth) throws Exception {

        SpRIQuality riQualityRating = spSupplierRatingResult.getRiQuality();
        SpQuality qualityPieces = riQualityRating.getQualityPieces();
        SpQuality qualityLots = riQualityRating.getQualityLots();

                    
        List<SupplierRIQualityResponseDTO> resultList = getSupplierRIQualityRecords(request, 
                srSetup, childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth);
        
        if (!Objects.isNull(resultList) && !resultList.isEmpty()) {

            calculateRIQualityResult(srSetup, riQualityRating, resultList);
            
            logger.debug("QTY_ACC: " + qualityPieces.getQtyAccepted());
            logger.debug("QTY_REJ: " + qualityPieces.getQtyRejected());
            logger.debug("Pieces>QTY_PERCENT_ACC: " + qualityPieces.getResult());

            logger.debug("LOT_ACC: " + qualityLots.getQtyAccepted());
            logger.debug("LOT_REJ: " + qualityLots.getQtyRejected());
            logger.debug("Lots>LOT_PERCENT_ACC: " + qualityLots.getResult());

            logger.debug("FinalRating>RI_QUALITY: " + riQualityRating.getResult());
        }    
        
        if (!spSupplierRatingResult.getRiDelivery().getActivity().equals("R")) {
            if ((qualityPieces.getResult().compareTo(BigDecimal.ZERO) > 0) || (qualityLots.getResult().compareTo(BigDecimal.ZERO) > 0))
                riQualityRating.setActivity(EnumTypes.ACTIVITY_TYPE.QUALITY);
            else if (supplierPerformanceReceivingService.isRIActivityDormant(calcType, request, srSetup, false, EnumTypes.ACTIVITY_TYPE.QUALITY)) {
                riQualityRating.setActivity(EnumTypes.ACTIVITY_TYPE.DORMANT);
            }
            else {
                riQualityRating.setActivity(EnumTypes.ACTIVITY_TYPE.NONE);
            }
        }
            
        return resultList;
    }

}
