// LINT_TAG 8CDC4DCE8FB735AD512CD6086BA40811A4C202CA44BB14251FC837091C5F40A5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SrSetupDAO;
import com.tiptech.tipqadatamodel.dao.SupplierPerformanceRIQualityDAO;
import com.tiptech.tipqadatamodel.domain.BaseVendorRate;
import com.tiptech.tipqadatamodel.domain.SpQuality;
import com.tiptech.tipqadatamodel.domain.SpRIQuality;
import com.tiptech.tipqadatamodel.domain.SpRatingResult;
import com.tiptech.tipqadatamodel.domain.SpSupplierSearch;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.domain.SrVendorRateQm;
import com.tiptech.tipqadatamodel.domain.SupplierRIQuality;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.Date;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

/**
 *
 * @author mob
 */
@Service(value = "SupplierPerformanceRIQualityService")
@Scope("singleton")
public class SupplierPerformanceRIQualityService {
    
    final static Logger logger = LogManager.getLogger(SupplierPerformanceRIQualityService.class);
    
    @Autowired
    SrSetupDAO srSetupDao;
    
    @Autowired
    private SupplierPerformanceRIQualityDAO supplierPerformanceRIQualityDAO;
    
    public List<SupplierRIQuality> getSupplierRIQualityRecords(SpSupplierSearch spSupplierSearch, 
            SrSetup srSetup, List<String> childBusinessUnitList, List<String> businessUnitMBUList,
            Date startDateOfMonth, Date endDateOfMonth, boolean includeChildSuppliers) {
        
        List<SupplierRIQuality> resultList = supplierPerformanceRIQualityDAO.getSupplierRIQualityRecords(
             spSupplierSearch, srSetup, childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth, includeChildSuppliers);
        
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
                                    .filter(Objects::nonNull)
                                    .reduce(BigDecimal.ZERO, BigDecimal::add));
                
        //Pieces Qty Rejected = Sum of qtyRejected in riQualityList (List<SupplierRIQuality>)
        qualityPieces.setQtyRejected(riQualityList.stream()
                                    .map(SupplierRIQuality::getQtyRejected)
                                    .filter(Objects::nonNull)
                                    .reduce(BigDecimal.ZERO, BigDecimal::add));
        
        qualityPieces.calculate();

        //Lots Qty Rejected = size of riQualityList (List<SupplierRIQuality>) with qtyRejected > 0
        qualityLots.setQtyRejected(new BigDecimal(riQualityList.stream()
                                    .map(SupplierRIQuality::getQtyRejected)
                                    .filter(q -> q != null && q.compareTo(BigDecimal.ZERO) > 0)
                                    .count()));

        //Lots Qty Accepted = size of riQualityList (List<SupplierRIQuality>) with qtyAccepted > 0 and qtyRejected == 0
        BigDecimal qtyAccepted = BigDecimal.valueOf(riQualityList.size()).subtract(qualityLots.getQtyRejected());
        qualityLots.setQtyAccepted(qtyAccepted);
        
        qualityLots.calculate();
        
        if ((qualityPieces.getResult().compareTo(BigDecimal.ZERO) > 0) || (qualityLots.getResult().compareTo(BigDecimal.ZERO) > 0)) {
            riQualityRating.setWeightPieces(new BigDecimal(srSetup.getRiWeightPieces()));
            riQualityRating.setWeightLots( srSetup.getRiWeightLots() != null ? new BigDecimal(srSetup.getRiWeightLots()) : BigDecimal.ZERO);
            riQualityRating.calculate(qualityPieces.getResult(), qualityLots.getResult());
        }
        /***********************************************************************/
        

        /**********RI Quality DPMO Calculations********************************/
        if("T".equals(srSetup.getIncludeDpmoCalc())) {
            //Total Defect Qty = Sum of defectQty in riQualityList (List<SupplierRIQuality>)
            BigDecimal totalDefectQty = riQualityList.stream()
                    .filter(object -> !isNull(object.getTotalOpportunityCount()))
                    .filter(object -> object.getTotalOpportunityCount().compareTo(BigDecimal.ZERO) > 0)
                    .map(SupplierRIQuality::getDefectQty)
                    .filter(Objects::nonNull)
                    .reduce(BigDecimal.ZERO, BigDecimal::add);
            riQualityRating.setTotalDefects(totalDefectQty);

            //Total Opportunity Count = Sum of TotalOpportunityCount in riQualityList (List<SupplierRIQuality>)
            BigDecimal totalOpportunityCount = riQualityList.stream()
                    .filter(object -> !isNull(object.getTotalOpportunityCount()))
                    .filter(object -> object.getTotalOpportunityCount().compareTo(BigDecimal.ZERO) > 0)
                    .map(SupplierRIQuality::getTotalOpportunityCount)
                    .filter(Objects::nonNull)
                    .reduce(BigDecimal.ZERO, BigDecimal::add);
            riQualityRating.setTotalOpportunityCount(totalOpportunityCount);

            //Total Qty = Sum of totalQty in riQualityList (List<SupplierRIQuality>)
            BigDecimal totalQty = riQualityList.stream()
                    .filter(object -> !isNull(object.getTotalOpportunityCount()))
                    .filter(object -> object.getTotalOpportunityCount().compareTo(BigDecimal.ZERO) > 0)
                    .map(SupplierRIQuality::getLotQty)
                    .filter(Objects::nonNull)
                    .reduce(BigDecimal.ZERO, BigDecimal::add);
            riQualityRating.setTotalQty(totalQty);
            if (BigDecimal.ZERO.compareTo(totalOpportunityCount) != 0) {
                riQualityRating.setDpmo(totalDefectQty.divide(totalOpportunityCount, RoundingMode.HALF_EVEN).multiply(new BigDecimal("1000000")));
            } else {
                riQualityRating.setDpmo(null);
            }
        } else {
            riQualityRating.setTotalDefects(null);
            riQualityRating.setTotalOpportunityCount(null);
            riQualityRating.setTotalQty(null);
            riQualityRating.setDpmo(null);
        }
        /***********************************************************************/
        
    }

    private List<SupplierRIQuality> calculateReceivingQuality(SpSupplierSearch spSupplierSearch,
            SrSetup srSetup, SpRatingResult spSupplierRatingResult,
            List<String> childBusinessUnitList, List<String> businessUnitMBUList,
            Date startDateOfMonth, Date endDateOfMonth, boolean includeChildSuppliers) throws Exception {

        SpRIQuality riQualityRating = spSupplierRatingResult.getRiQuality();
        SpQuality qualityPieces = riQualityRating.getQualityPieces();
        SpQuality qualityLots = riQualityRating.getQualityLots();

                    
        List<SupplierRIQuality> resultList = getSupplierRIQualityRecords(spSupplierSearch, 
                srSetup, childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth, includeChildSuppliers);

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
        logger.debug("DPMO: " + riQualityRating.getDpmo());
        
        if ((!isNull(qualityPieces.getResult()) && (qualityPieces.getResult().compareTo(BigDecimal.ZERO) > 0))
                || (!isNull(qualityLots.getResult()) && (qualityLots.getResult().compareTo(BigDecimal.ZERO) > 0))) {
            riQualityRating.setActivity(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.QUALITY);
        }
        /* Only two activities possible for Quality: "Q" or "N", so no need to check Dormancy for quality */
        //else if ((!spSupplierRatingResult.getRiDelivery().getActivity().equals(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.RECEIVE))
        //        && (supplierPerformanceReceivingService.isActivityDormant(calcType, request, srSetup, false, EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.QUALITY))) {
        //    riQualityRating.setActivity(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.DORMANT);
       // }
        else {
            riQualityRating.setActivity(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE);
        }
            
        return resultList;
    }

    public List<SupplierRIQuality> executeRIQualityRating(SpSupplierSearch spSupplierSearch,
            SrSetup srSetup, SpRatingResult spSupplierRatingResult,
            List<String> childBusinessUnitList, List<String> businessUnitMBUList,
            Date startDateOfMonth, Date endDateOfMonth, boolean includeChildSuppliers) throws Exception {
        
        List<SupplierRIQuality> riQualities = calculateReceivingQuality(spSupplierSearch,
            srSetup, spSupplierRatingResult, childBusinessUnitList, 
            businessUnitMBUList, startDateOfMonth, endDateOfMonth, includeChildSuppliers);
        
        return riQualities;
    }

    public void executeRISiteQualityRating (EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType,
            SupplierPerformanceRequestDTO request, SrSetup srSetup, List<SupplierRIQuality> riQualities, 
            String supplierSite, SpRatingResult spSiteRatingResult) throws Exception {
        
        SpRIQuality riSiteQualityRating = spSiteRatingResult.getRiQuality();
        SpQuality qualitySitePieces = riSiteQualityRating.getQualityPieces();
        SpQuality qualitySiteLots = riSiteQualityRating.getQualityLots();
        //Resuse the riQualities from the parent and filter for each supplier site
        List<SupplierRIQuality> riSiteQualities = riQualities.stream().filter(q ->
                                   !isNull(q.getSiteCode()) && q.getSiteCode().equals(supplierSite))
                               .collect(Collectors.toList());
        if ((!isNull(riSiteQualities)) && (riSiteQualities.size() > 0)) {
            calculateRIQualityResult(srSetup, riSiteQualityRating, riSiteQualities);

            if ((!isNull(qualitySitePieces.getResult()) && (qualitySitePieces.getResult().compareTo(BigDecimal.ZERO) > 0))
                    || (!isNull(qualitySiteLots.getResult()) && (qualitySiteLots.getResult().compareTo(BigDecimal.ZERO) > 0))) {
                riSiteQualityRating.setActivity(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.QUALITY);
            }
            //else if ((!spSiteRatingResult.getRiDelivery().getActivity().equals(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.RECEIVE))
            //        && (supplierPerformanceReceivingService.isActivityDormant(calcType, request, srSetup, true, EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.QUALITY))) {
            //    riSiteQualityRating.setActivity(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.DORMANT);
            //}
            else {
                riSiteQualityRating.setActivity(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE);
            }
       }
    }
    
    public SpRIQuality getPriorMonthQualityRating(BaseVendorRate priorBaseVendorRate,
            SrVendorRateQm priorSrVendorRateQm) {
        SpRIQuality priorRIQualityRating = new SpRIQuality();
//        SpQuality qualityPieces = priorRIQualityRating.getQualityPieces();
//        SpQuality qualityLots = priorRIQualityRating.getQualityLots();
//
//        qualityPieces.setQtyAccepted(priorBaseVendorRate.getQtyAcc());
//        qualityPieces.setQtyRejected(priorBaseVendorRate.getQtyRej());
//        qualityPieces.setResult(priorBaseVendorRate.getQtyPercentAcc());
//        qualityLots.setQtyAccepted(priorBaseVendorRate.getLotAcc());
//        qualityLots.setQtyRejected(priorBaseVendorRate.getLotRej());
//        qualityLots.setResult(priorBaseVendorRate.getLotPercentAcc());

        /**Carry forward only final rating not other things such as quantities**/
        priorRIQualityRating.setResult(priorBaseVendorRate.getRiQuality());
        if (!isNull(priorSrVendorRateQm)) {
//            priorRIQualityRating.setDpmo(priorSrVendorRateQm.getDpmo());
//            priorRIQualityRating.setTotalDefects(priorSrVendorRateQm.getTotalDefectQty());
//            priorRIQualityRating.setTotalOpportunityCount(priorSrVendorRateQm.getTotalOpportunityCount());
//            priorRIQualityRating.setTotalQty(priorSrVendorRateQm.getTotalReceivingQty());
        }

        return priorRIQualityRating;
    }
   
}
