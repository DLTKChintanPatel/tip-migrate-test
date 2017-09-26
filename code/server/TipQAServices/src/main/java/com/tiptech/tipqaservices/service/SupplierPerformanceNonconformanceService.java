/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.dao.GVendorSitesDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceRatingDAO;
import com.tiptech.tipqadatamodel.dao.SrSetupDAO;
import com.tiptech.tipqadatamodel.dao.SupplierRatingDAO;
import com.tiptech.tipqadatamodel.domain.BaseVendorRate;
import com.tiptech.tipqadatamodel.domain.SpDelivery;
import com.tiptech.tipqadatamodel.domain.SpNcRate;
import com.tiptech.tipqadatamodel.domain.SpQuality;
import com.tiptech.tipqadatamodel.domain.SpRIDelivery;
import com.tiptech.tipqadatamodel.domain.SpRIQuality;
import com.tiptech.tipqadatamodel.domain.SpRIRate;
import com.tiptech.tipqadatamodel.domain.SpRatingResult;
import com.tiptech.tipqadatamodel.domain.SrNcScale;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.domain.SrVendorRateQm;
import com.tiptech.tipqadatamodel.domain.SupplierNCLineRecords;
import com.tiptech.tipqadatamodel.domain.SupplierNCRecord;
import com.tiptech.tipqadatamodel.domain.SupplierNcLetterAndLineLevel;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE;
import com.tiptech.tipqadatamodel.util.EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE;
import java.math.BigDecimal;
import java.util.ArrayList;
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
 * @author mwi
 */
@Service(value = "SupplierPerformanceNonconformanceService")
@Scope("singleton")
public class SupplierPerformanceNonconformanceService {
    
    final static Logger logger = LogManager.getLogger(SupplierPerformanceReceivingService.class);
    
    @Autowired
    private NonconformanceRatingDAO nonconformanceRatingDAO;
    
    @Autowired
    GVendorDAO gVendorDAO;
    
    @Autowired
    SupplierRatingDAO supplierRatingDAO;
    
    @Autowired
    GVendorSitesDAO gVendorSitesDAO;
    
    @Autowired
    SrSetupDAO srSetupDao;
    
    public List<SupplierNCLineRecords> getSupplierNonconformanceRecords(SupplierPerformanceRequestDTO request, 
            SrSetup srSetup, SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType, List<String> childBusinessUnitList, List<String> businessUnitMBUList,
            Date startDateOfMonth, Date endDateOfMonth) {
        
        List<SupplierNCLineRecords> resultList = new ArrayList<>();
        
        List<SupplierNCRecord> ncRecordList = nonconformanceRatingDAO.getSupplierNonconformanceRecords(
             calcType, request, srSetup, childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth);
        
        if (!Objects.isNull(ncRecordList) && !ncRecordList.isEmpty()) {

            ncRecordList.forEach((dto) -> {
                List<SupplierNcLetterAndLineLevel> ncDetails = nonconformanceRatingDAO.getLineAndLetterLevelDetails(dto.getNcsn(), dto.getBusinessUnit(), businessUnitMBUList);
                if (!Objects.isNull(ncDetails) && !ncDetails.isEmpty()) {
                    for (SupplierNcLetterAndLineLevel ncLineDetails : ncDetails) {
                        SupplierNCLineRecords nonconformance = new SupplierNCLineRecords();
                        nonconformance.setNcsn(dto.getNcsn());
                        nonconformance.setNcNumber(dto.getNcNumber());
                        nonconformance.setNcStatus(dto.getNcStatus());
                        nonconformance.setTypeSrClass(dto.getTypeSrClass());
                        nonconformance.setNcPn(dto.getNcPn());
                        nonconformance.setLotsRated(dto.getNcQtyNc().divide(dto.getNcLotQty(), 2, BigDecimal.ROUND_HALF_UP));
                        nonconformance.setNcQtyNc(dto.getNcQtyNc());
                        nonconformance.setPiecesRated(ncLineDetails.getLineQty());
                        nonconformance.setNcLotQty(dto.getNcLotQty());
                        nonconformance.setNcDateDisp(dto.getNcDateDisp());
                        nonconformance.setNcDateCLS(dto.getNcDateCLS());
                        nonconformance.setNcDateAppr(dto.getNcDateAppr());
                        nonconformance.setNcSupplier(dto.getNcSupplier());
                        nonconformance.setSiteCode(dto.getSiteCode());
                        nonconformance.setNcType(dto.getNcType());
                        nonconformance.setNcTypeRev(dto.getNcTypeRev());
                        nonconformance.setBusinessUnit(dto.getBusinessUnit());
                        nonconformance.setNcLetter(ncLineDetails.getNcLetter());
                        nonconformance.setLineNumber(ncLineDetails.getLineNumber());
                        nonconformance.setCauseCode(ncLineDetails.getCauseCode());
                        nonconformance.setDisposition(ncLineDetails.getDisposition());
                        nonconformance.setLineQty(ncLineDetails.getLineQty());   
                        resultList.add(nonconformance);
                    }
                }
            });

        }
               
        return resultList;
    }
    
    public List<SupplierNCLineRecords> executeNcRating(
            SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType, SupplierPerformanceRequestDTO request, 
            SrSetup srSetup, SpRatingResult spSupplierRatingResult,
            List<String> childBusinessUnitList, List<String> businessUnitMBUList,
            Date startDateOfMonth, Date endDateOfMonth) throws Exception {
        
        List<SupplierNCLineRecords> nonconformance = null;
        
        nonconformance = calculateNCSupplierRating(calcType, request, srSetup, spSupplierRatingResult, 
                childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth);
    
        return nonconformance;
    }
    
    public List<SupplierNCLineRecords> calculateNCSupplierRating(SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType,
            SupplierPerformanceRequestDTO request, SrSetup srSetup, SpRatingResult spSupplierRatingResult,
            List<String> childBusinessUnitList, List<String> businessUnitMBUList,
            Date startDateOfMonth, Date endDateOfMonth) throws Exception {
        
        SpNcRate ncRate = spSupplierRatingResult.getNcRate();
        
        List<SupplierNCLineRecords> resultList = getSupplierNonconformanceRecords(request, 
                srSetup, calcType, childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth);
        
        if (!Objects.isNull(resultList) && !resultList.isEmpty()) {
            ncRate.setActivity(SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.ACTIVITY_NC);
            calculateNcRating(srSetup, spSupplierRatingResult, resultList);            
        } else {
            ncRate.setActivity(SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE);            
        }
        
        return resultList;
    }
    
    public void executeNcSiteRating (SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType,
            SupplierPerformanceRequestDTO request, SrSetup srSetup, List<SupplierNCLineRecords> nonconformances, 
            String supplierSite, SpRatingResult spSiteRatingResult) throws Exception {
        
            //Resuse the caTransactions from the parent and filter for each supplier site
            List<SupplierNCLineRecords> ncSiteTransactions = nonconformances.stream().filter(nc ->
                                        !isNull(nc.getSiteCode()) && nc.getSiteCode().equals(supplierSite))
                                    .collect(Collectors.toList());
            if ((!isNull(ncSiteTransactions)) && (ncSiteTransactions.size() > 0)) {
                calculateNcRating(srSetup, spSiteRatingResult, ncSiteTransactions);

            }
    }
    
    private void calculateNcRating(SrSetup srSetup, SpRatingResult spSupplierRatingResult, 
            List<SupplierNCLineRecords> nonconformances) {
        
        SpNcRate ncRate = spSupplierRatingResult.getNcRate();     
        
        List<SrNcScale> ncScales = srSetupDao.getNcScale(srSetup.getSrCategory(), srSetup.getBusinessUnit());
        BigDecimal scaleFactor;
        
        SpRIQuality riQualityRating = spSupplierRatingResult.getRiQuality();
        SpQuality qualityPieces = riQualityRating.getQualityPieces();
        SpQuality qualityLots = riQualityRating.getQualityLots();
        
        SpRIDelivery riDeliveryRating = spSupplierRatingResult.getRiDelivery();
        SpDelivery deliveryPieces = riDeliveryRating.getDeliveryPieces();
        SpDelivery deliveryLots = riDeliveryRating.getDeliveryLots();
            
        BigDecimal totalPieces;
        BigDecimal totalLots; 
        
        if ("T".equals(srSetup.getQualUsesDateRec())) {
            totalPieces = deliveryPieces.getQtyTotal();
            totalLots = deliveryLots.getQtyTotal();            
        } else {
            totalPieces = qualityPieces.getQtyAccepted().add(qualityPieces.getQtyRejected());
            totalLots = qualityLots.getQtyAccepted().add(qualityLots.getQtyRejected());
        }
          
        BigDecimal wtPcs = new BigDecimal(srSetup.getNcWeightPieces());
        BigDecimal wtLots = new BigDecimal(srSetup.getNcWeightLots());
            
        BigDecimal ncPcsEval = BigDecimal.ZERO;
        BigDecimal ncLotsEval = BigDecimal.ZERO;
        BigDecimal trueRating = BigDecimal.ZERO;
        BigDecimal finalRating = BigDecimal.ZERO;  
            
        for (SupplierNCLineRecords ncRecord : nonconformances) {
            
            if ("T".equals(srSetup.getUseNcScales())){
                scaleFactor = ncScales.stream().filter(scale ->
                        (scale.getSrCategory().equals(srSetup.getSrCategory()))
                                && (scale.getNcDisposition().equals(ncRecord.getDisposition()))
                                && (scale.getBusinessUnit().equals(srSetup.getBusinessUnit())))
                        .findFirst()  //orElse(null)
                        .get().getScaleFactor();
            } else {
                scaleFactor = BigDecimal.ONE;                
            }
            
            ncPcsEval = ncPcsEval.add(ncRecord.getPiecesRated().multiply(scaleFactor));
            ncLotsEval = ncLotsEval.add(ncRecord.getLotsRated().multiply(scaleFactor));                    
        }
            
        if (!(totalPieces.compareTo(BigDecimal.ZERO) == 0)){
            trueRating = ((totalPieces.subtract(ncPcsEval)).divide(totalPieces, 2, BigDecimal.ROUND_HALF_UP)).multiply(wtPcs);
        }
        if (!(totalLots.compareTo(BigDecimal.ZERO) == 0)){
            trueRating = trueRating.add(((totalLots.subtract(ncLotsEval)).divide(totalLots, 2, BigDecimal.ROUND_HALF_UP)).multiply(wtLots));
        }
            
        if (!(trueRating.compareTo(BigDecimal.ZERO) < 0)){
            finalRating = trueRating;      
        }
        
        ncRate.setTotalPieces(totalPieces);
        ncRate.setTotalLots(totalLots);
        ncRate.setWtPcs(wtPcs);
        ncRate.setWtlots(wtLots);
        ncRate.setNcPcsEval(ncPcsEval);
        ncRate.setNcLotsEval(ncLotsEval);
        ncRate.setTrueRating(trueRating);
        ncRate.setFinalRating(finalRating);
        
    }
    
    public SpNcRate getPriorMonthNcRating(SrVendorRateQm priorSrVendorRateQm) {
        SpNcRate priorNcRating = new SpNcRate();

        priorNcRating.setTrueRating(priorSrVendorRateQm.getNcOverall());
        priorNcRating.setFinalRating(priorSrVendorRateQm.getNcOverallFinal());
        priorNcRating.setNcLotsEval(priorSrVendorRateQm.getNcOverallLots());
        priorNcRating.setNcPcsEval(priorSrVendorRateQm.getNcOverallPieces());

        return priorNcRating;
    }
   
}