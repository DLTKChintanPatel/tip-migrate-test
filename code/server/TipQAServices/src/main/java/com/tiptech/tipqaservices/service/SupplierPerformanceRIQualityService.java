/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.SrSetupDAO;
import com.tiptech.tipqadatamodel.dao.SupplierPerformanceRIQualityDAO;
import com.tiptech.tipqadatamodel.domain.SpQuality;
import com.tiptech.tipqadatamodel.domain.SpRIQuality;
import com.tiptech.tipqadatamodel.domain.SpRatingResult;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.domain.SupplierRIQuality;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.math.BigDecimal;
import java.util.Date;
import java.util.List;
import java.util.Objects;
import static java.util.Objects.isNull;
import java.util.stream.Collectors;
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
    
    public List<SupplierRIQuality> getSupplierRIQualityRecords(SupplierPerformanceRequestDTO request, 
            SrSetup srSetup, List<String> childBusinessUnitList, List<String> businessUnitMBUList,
            Date startDateOfMonth, Date endDateOfMonth) {
        
        List<SupplierRIQuality> resultList = supplierPerformanceRUQualityDAO.getSupplierRIQualityRecords(
             request, srSetup, childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth);
        
        return resultList;
    }
    
    private void calculateRIQualityResult(SrSetup srSetup, SpRIQuality riQualityRating, 
            List<SupplierRIQuality> riQualityList) {
        
        /**********RI Quality Base Calculations********************************/
        SpQuality qualityPieces = riQualityRating.getQualityPieces();
        SpQuality qualityLots = riQualityRating.getQualityLots();

        //Pieces Qty Accepted = Sum of qtyAccepted in riQualityList (List<SupplierRIQuality>)
        qualityPieces.setQtyAccepted(riQualityList.stream()
                                    .map(SupplierRIQuality::getQtyAccepted)
                                    .reduce(BigDecimal.ZERO, BigDecimal::add));
        
        //Pieces Qty Rejected = Sum of qtyRejected in riQualityList (List<SupplierRIQuality>)
        qualityPieces.setQtyRejected(riQualityList.stream()
                                    .map(SupplierRIQuality::getQtyRejected)
                                    .reduce(BigDecimal.ZERO, BigDecimal::add));
        
        qualityPieces.calculate();

        //Lots Qty Accepted = size of riQualityList (List<SupplierRIQuality>) with qtyAccepted > 0
        qualityLots.setQtyAccepted(new BigDecimal(riQualityList.stream()
                                    .map(SupplierRIQuality::getQtyAccepted)
                                    .filter(q -> q.compareTo(BigDecimal.ZERO) > 0)
                                    .count()));
        
        //Lots Qty Rejected = size of riQualityList (List<SupplierRIQuality>) with qtyRejected > 0
        qualityLots.setQtyRejected(new BigDecimal(riQualityList.stream()
                                    .map(SupplierRIQuality::getQtyRejected)
                                    .filter(q -> q.compareTo(BigDecimal.ZERO) > 0)
                                    .count()));
        
        qualityLots.calculate();
        
        if ((qualityPieces.getResult().compareTo(BigDecimal.ZERO) > 0) || (qualityLots.getResult().compareTo(BigDecimal.ZERO) > 0)){
            riQualityRating.setWeightPieces(new BigDecimal(srSetup.getRiWeightPieces()));
            riQualityRating.setWeightLots(new BigDecimal(srSetup.getRiWeightLots()));
            riQualityRating.calculate(qualityPieces.getResult(), qualityLots.getResult());
        }
        /***********************************************************************/
        

        /**********RI Quality DPMO Calculations********************************/
        //Total Defect Qty = Sum of defectQty in riQualityList (List<SupplierRIQuality>)
        BigDecimal totalDefectQty = riQualityList.stream()
                                .map(SupplierRIQuality::getDefectQty)
                                .filter(Objects::nonNull)
                                .reduce(BigDecimal.ZERO, BigDecimal::add);
        riQualityRating.setTotalDefects(totalDefectQty);

        //Total Opportunity Count = Sum of TotalOpportunityCount in riQualityList (List<SupplierRIQuality>)
        BigDecimal totalOpportunityCount = riQualityList.stream()
                                .map(SupplierRIQuality::getTotalOpportunityCount)
                                .filter(Objects::nonNull)
                                .reduce(BigDecimal.ZERO, BigDecimal::add);
        riQualityRating.setTotalOpportunityCount(totalOpportunityCount);
        
        //Total Qty = Sum of totalQty in riQualityList (List<SupplierRIQuality>)
        BigDecimal totalQty = riQualityList.stream()
                                .map(SupplierRIQuality::getLotQty)
                                .filter(Objects::nonNull)
                                .reduce(BigDecimal.ZERO, BigDecimal::add);
        riQualityRating.setTotalQty(totalQty);

        /***********************************************************************/
        
    }

    public List<SupplierRIQuality> calculateReceivingQuality(EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType,
            SupplierPerformanceRequestDTO request, SrSetup srSetup, SpRatingResult spSupplierRatingResult,
            List<String> childBusinessUnitList, List<String> businessUnitMBUList,
            Date startDateOfMonth, Date endDateOfMonth) throws Exception {

        SpRIQuality riQualityRating = spSupplierRatingResult.getRiQuality();
        SpQuality qualityPieces = riQualityRating.getQualityPieces();
        SpQuality qualityLots = riQualityRating.getQualityLots();

                    
        List<SupplierRIQuality> resultList = getSupplierRIQualityRecords(request, 
                srSetup, childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth);
        
        if (!Objects.isNull(resultList) && !resultList.isEmpty()) {

            calculateRIQualityResult(srSetup, riQualityRating, resultList);
            
            /* Base Quality Calc results */
            logger.debug("QTY_ACC: " + qualityPieces.getQtyAccepted());
            logger.debug("QTY_REJ: " + qualityPieces.getQtyRejected());
            logger.debug("Pieces>QTY_PERCENT_ACC: " + qualityPieces.getResult());
            logger.debug("LOT_ACC: " + qualityLots.getQtyAccepted());
            logger.debug("LOT_REJ: " + qualityLots.getQtyRejected());
            logger.debug("Lots>LOT_PERCENT_ACC: " + qualityLots.getResult());
            logger.debug("FinalRating>RI_QUALITY: " + riQualityRating.getResult());

            /* DPMO Quality Calc results */
            //logger.debug("Defects per Unit: " + dpu);
            logger.debug("Total DefectQty: " + riQualityRating.getTotalDefects());
            logger.debug("Total OpportunityCount: " + riQualityRating.getTotalOpportunityCount());
            logger.debug("Total Qty: " + riQualityRating.getTotalQty());
            logger.debug("Defect Percentage: " + riQualityRating.getDefectPercent());
            logger.debug("Yield Percentage: " + riQualityRating.getYieldPercent());
            logger.debug("DPMO: " + riQualityRating.getDPMO());
            
//            //Total Defect Qty = Sum of defectQty in resultList (List<SupplierRIQuality>)
//            BigDecimal totalDefectQty = resultList.stream()
//                                    .map(SupplierRIQuality::getDefectQty)
//                                    .filter(Objects::nonNull)
//                                    .reduce(BigDecimal.ZERO, BigDecimal::add);
//            logger.debug("Total DefectQty: " + totalDefectQty);
//
//            //Total Opportunity Count = Sum of receiverOpportunityCount (where DefectQty > 0) in resultList (List<SupplierRIQuality>)
//            BigDecimal totalOC = resultList.stream()
//                                    .filter(d -> !isNull(d.getDefectQty()))
//                                    .map(SupplierRIQuality::getReceiverOpportunityCount)
//                                    .reduce(BigDecimal.ZERO, BigDecimal::add);
//            logger.debug("Total OpportunityCount (where DefectQty > 0): " + totalOC);
//
//            //Total Lot Qty = Sum of lotQty (where DefectQty > 0) in resultList (List<SupplierRIQuality>)
//            BigDecimal totalLotQty = resultList.stream()
//                                    .filter(d -> !isNull(d.getDefectQty()))
//                                    .map(SupplierRIQuality::getLotQty)
//                                    .reduce(BigDecimal.ZERO, BigDecimal::add);
//            logger.debug("Total LotQty (where DefectQty > 0): " + totalLotQty);
//            BigDecimal dpu = totalDefectQty.divide(totalLotQty.multiply(totalOC), 2, BigDecimal.ROUND_HALF_UP);
//            BigDecimal defectPercent = dpu.multiply(BigDecimal.valueOf(100L));
//            logger.debug("Defects per Unit: " + dpu);
//            logger.debug("Defect Percentage: " + defectPercent);
//            logger.debug("Yield Percentage: " + (new BigDecimal(100L)).subtract(defectPercent));
//            logger.debug("DPMO: " + dpu.multiply(BigDecimal.valueOf(1e6)));
//            
//            
//            //Defct Count = Receiver Count (where DefectQty > 0) in resultList (List<SupplierRIQuality>)
//            Long defectCount = resultList.stream()
//                                    .map(SupplierRIQuality::getDefectQty)
//                                    .filter(Objects::nonNull).count();
//            logger.debug("Receiver Count (where DefectQty > 0): " + defectCount);
//            
//            //Total DPMO = Sum of calculated DPMO in resultList (List<SupplierRIQuality>)
//            BigDecimal dpmo = resultList.stream()
//                                    .map(SupplierRIQuality::getDPMO)
//                                    .reduce(BigDecimal.ZERO, BigDecimal::add);
//            logger.debug("Total DPMO: " + dpmo);
//
//            //Total DPMOPercent = Sum of calculated DPMO in resultList (List<SupplierRIQuality>)
//            BigDecimal dpmoPercent = resultList.stream()
//                                    .map(SupplierRIQuality::getDPMOPercent)
//                                    .reduce(BigDecimal.ZERO, BigDecimal::add);
//            logger.debug("Total DPMO Percentage: " + dpmoPercent);
//
//            //Total DPMO = Sum of calculated DPMO Yield in resultList (List<SupplierRIQuality>)
//            BigDecimal dpmoYield = resultList.stream()
//                                    .map(SupplierRIQuality::getDPMOYield)
//                                    .reduce(BigDecimal.ZERO, BigDecimal::add);
//            logger.debug("Total DPMO Yield: " + dpmoYield);

        }    
        
        if (!spSupplierRatingResult.getRiDelivery().getActivity().equals(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.RECEIVE)) {
            if ((qualityPieces.getResult().compareTo(BigDecimal.ZERO) > 0) || (qualityLots.getResult().compareTo(BigDecimal.ZERO) > 0))
                riQualityRating.setActivity(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.QUALITY);
            else if (supplierPerformanceReceivingService.isRIActivityDormant(calcType, request, srSetup, false, EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.QUALITY)) {
                riQualityRating.setActivity(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.DORMANT);
            }
            else {
                riQualityRating.setActivity(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE);
            }
        }
            
        return resultList;
    }

}
