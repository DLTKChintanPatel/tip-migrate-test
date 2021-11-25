// LINT_TAG 913440DCD1E7B332AAD3A0F0E4FC5AE0404A2BBEC8C036AA687765815E20EA7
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
import com.tiptech.tipqadatamodel.domain.SpDelivery;
import com.tiptech.tipqadatamodel.domain.SpNcRate;
import com.tiptech.tipqadatamodel.domain.SpQuality;
import com.tiptech.tipqadatamodel.domain.SpRIDelivery;
import com.tiptech.tipqadatamodel.domain.SpRIQuality;
import com.tiptech.tipqadatamodel.domain.SpRatingResult;
import com.tiptech.tipqadatamodel.domain.SpSupplierSearch;
import com.tiptech.tipqadatamodel.domain.SrNcScale;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.domain.SrVendorRateQm;
import com.tiptech.tipqadatamodel.domain.SupplierNCLineRecords;
import com.tiptech.tipqadatamodel.domain.SupplierNCRecord;
import com.tiptech.tipqadatamodel.domain.SupplierNcLetterAndLineLevel;
import com.tiptech.tipqadatamodel.util.EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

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
    
    public List<SupplierNCLineRecords> getSupplierNonconformanceRecords(SpSupplierSearch spSupplierSearch, 
            SrSetup srSetup, List<String> childBusinessUnitList, List<String> businessUnitMBUList,
            Date startDateOfMonth, Date endDateOfMonth, boolean includeChildSuppliers) {
        
        List<SupplierNCLineRecords> resultList = new ArrayList<>();
        
        List<SupplierNCRecord> ncRecordList = nonconformanceRatingDAO.getSupplierNonconformanceRecords(
             spSupplierSearch, srSetup, childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth, includeChildSuppliers);
        
        if (!isNull(ncRecordList) && !ncRecordList.isEmpty()) {

            ncRecordList.forEach((dto) -> {
                List<SupplierNcLetterAndLineLevel> ncDetails = nonconformanceRatingDAO.getLineAndLetterLevelDetails(dto.getNcsn(), dto.getBusinessUnit(), businessUnitMBUList);
                if (!isNull(ncDetails) && !ncDetails.isEmpty()) {
                    for (SupplierNcLetterAndLineLevel ncLineDetails : ncDetails) {
                        SupplierNCLineRecords nonconformance = new SupplierNCLineRecords();
                        nonconformance.setNcsn(dto.getNcsn());
                        nonconformance.setNcNumber(dto.getNcNumber());
                        nonconformance.setNcStatus(dto.getNcStatus());
                        nonconformance.setTypeSrClass(dto.getTypeSrClass());
                        nonconformance.setNcPn(dto.getNcPn());
                        nonconformance.setLotsRated(ncLineDetails.getLineQty().divide(dto.getNcLotQty(), 2, BigDecimal.ROUND_HALF_UP));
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
    
    public List<SupplierNCLineRecords> executeNcRating(SpSupplierSearch spSupplierSearch, 
            SrSetup srSetup, SpRatingResult spSupplierRatingResult,
            List<String> childBusinessUnitList, List<String> businessUnitMBUList,
            Date startDateOfMonth, Date endDateOfMonth, boolean includeChildSuppliers) throws Exception {
        
        List<SupplierNCLineRecords> nonconformance = calculateNCSupplierRating(spSupplierSearch, srSetup,  
                spSupplierRatingResult, childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth, includeChildSuppliers);
    
        return nonconformance;
    }
    
    public List<SupplierNCLineRecords> calculateNCSupplierRating(SpSupplierSearch spSupplierSearch,
            SrSetup srSetup, SpRatingResult spSupplierRatingResult,
            List<String> childBusinessUnitList, List<String> businessUnitMBUList,
            Date startDateOfMonth, Date endDateOfMonth, boolean includeChildSuppliers) throws Exception {
        
        SpNcRate ncRate = spSupplierRatingResult.getNcRate();
        
        List<SupplierNCLineRecords> resultList = getSupplierNonconformanceRecords(spSupplierSearch, 
                srSetup, childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth, includeChildSuppliers);
        
        if (!isNull(resultList) && !resultList.isEmpty()) {
            ncRate.setActivity(SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.ACTIVITY_NC);
            calculateNcRating(srSetup, spSupplierRatingResult, resultList);            
        } else {
            ncRate.setActivity(SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE);            
        }
        
        return resultList;
    }
    
    public void executeNcSiteRating(SrSetup srSetup, List<SupplierNCLineRecords> nonconformances, 
            String supplierSite, SpRatingResult spSiteRatingResult) throws Exception {
        
            //Resuse the caTransactions from the parent and filter for each supplier site
            List<SupplierNCLineRecords> ncSiteTransactions = nonconformances.stream().filter(nc ->
                                        !isNull(nc.getSiteCode()) && nc.getSiteCode().equals(supplierSite))
                                    .collect(Collectors.toList());
            if ((!isNull(ncSiteTransactions)) && (ncSiteTransactions.size() > 0)) {
                spSiteRatingResult.getNcRate().setActivity(SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.ACTIVITY_NC);
                calculateNcRating(srSetup, spSiteRatingResult, ncSiteTransactions);

            } else {
                spSiteRatingResult.getNcRate().setActivity(SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE);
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
          
        BigDecimal wtPcs = ((srSetup!= null && srSetup.getNcWeightPieces() != null) ? new BigDecimal(srSetup.getNcWeightPieces()) : BigDecimal.ZERO);
        BigDecimal wtLots = ((srSetup!= null && srSetup.getNcWeightLots() != null) ?new BigDecimal(srSetup.getNcWeightLots()): BigDecimal.ZERO);
            
        BigDecimal ncPcsEval = BigDecimal.ZERO;
        BigDecimal ncLotsEval = BigDecimal.ZERO;
        BigDecimal trueRating = BigDecimal.valueOf(100);  //default tp 100 for no activity or dormant
        BigDecimal finalRating = trueRating;

        List <String> ncNumberList = new ArrayList<>();
        for (SupplierNCLineRecords ncRecord : nonconformances) {
            if (ncNumberList.contains(ncRecord.getNcNumber())) {
                continue;
            }
            ncNumberList.add(ncRecord.getNcNumber());
        }

        for (String ncRecordNumber : ncNumberList) {
            List<SupplierNCLineRecords> ncRecordTransactions = nonconformances.stream().filter(nc ->
                            nc.getNcNumber().equals(ncRecordNumber))
                    .collect(Collectors.toList());

            BigDecimal ncRecordPcsEval = BigDecimal.ZERO;
            BigDecimal ncRecordLotsEval = BigDecimal.ZERO;
            BigDecimal ncRecordNcQtyNc = BigDecimal.ZERO;
            BigDecimal ncRecordNcLotQty = BigDecimal.ZERO;

            for (SupplierNCLineRecords ncRecord : ncRecordTransactions) {

                if ("T".equals(srSetup.getUseNcScales())) {

                    List<SrNcScale> scaleFactors = ncScales.stream().filter(scale ->
                                    (scale.getSrCategory().equals(srSetup.getSrCategory()))
                                            && (scale.getNcDisposition().equals(ncRecord.getDisposition()))
                                            && (scale.getBusinessUnit().equals(srSetup.getBusinessUnit())))
                            .collect(Collectors.toList());
                    if (scaleFactors.size() > 0) {
                        scaleFactor = scaleFactors.get(0).getScaleFactor();
                    } else {
                        scaleFactor = BigDecimal.ONE;
                    }
                } else {
                    scaleFactor = BigDecimal.ONE;
                }

                ncRecordNcQtyNc = ncRecord.getNcQtyNc();
                ncRecordNcLotQty = ncRecord.getNcLotQty();

                ncRecordPcsEval = ncRecordPcsEval.add(ncRecord.getPiecesRated().multiply(scaleFactor));
                ncRecordLotsEval = ncRecordLotsEval.add(ncRecord.getLotsRated().multiply(scaleFactor));
            }

            if (!"T".equals(srSetup.getUseNcScales()) && "F".equals(srSetup.getAlwNcpcsGtNcqty()) && ncRecordPcsEval.compareTo(ncRecordNcQtyNc) > 0) {
                ncRecordPcsEval = ncRecordNcQtyNc;
                ncRecordLotsEval = ncRecordNcQtyNc.divide(ncRecordNcLotQty, 4, RoundingMode.HALF_UP);
            }

            ncPcsEval = ncPcsEval.add(ncRecordPcsEval);
            ncLotsEval = ncLotsEval.add(ncRecordLotsEval);
        }

        if (!(totalPieces.compareTo(BigDecimal.ZERO) == 0)){
            trueRating = ((totalPieces.subtract(ncPcsEval)).divide(totalPieces, 4, BigDecimal.ROUND_HALF_UP)).multiply(wtPcs).setScale(2, BigDecimal.ROUND_HALF_UP);
        }
        if (!(totalLots.compareTo(BigDecimal.ZERO) == 0)){
            trueRating = trueRating.add(((totalLots.subtract(ncLotsEval)).divide(totalLots, 4, BigDecimal.ROUND_HALF_UP)).multiply(wtLots).setScale(2, BigDecimal.ROUND_HALF_UP));
        }
            
        if (!(trueRating.compareTo(BigDecimal.ZERO) < 0)){
            finalRating = trueRating;      
        } else if (trueRating.compareTo(BigDecimal.ZERO) < 0) {
            finalRating = BigDecimal.ZERO;
        }
        
        ncRate.setTotalPieces(totalPieces);
        ncRate.setTotalLots(totalLots);
        ncRate.setWtPcs(wtPcs);
        ncRate.setWtlots(wtLots);
        ncRate.setNcPcsEval(ncPcsEval);
        ncRate.setNcLotsEval(ncLotsEval);
        ncRate.setTrueRating(trueRating);
        ncRate.setFinalRating(finalRating);
        
        logger.debug("TotalPieces: " + totalPieces);
        logger.debug("TotalLots: " + totalLots);
        logger.debug("WtPcs: " + wtPcs);
        logger.debug("Wtlots: " + wtLots);
        logger.debug("NcPcsEval: " + ncPcsEval);
        logger.debug("NcLotsEval: " + ncLotsEval);
        logger.debug("TrueRating: " + trueRating);
        logger.debug("FinalRating: " + finalRating);
    }
    
    public SpNcRate getPriorMonthNcRating(SrVendorRateQm priorSrVendorRateQm) {
        SpNcRate priorNcRating = new SpNcRate();

        /**Carry forward only final rating not other things such as quantities**/
        priorNcRating.setTrueRating(priorSrVendorRateQm.getNcOverall());
        priorNcRating.setFinalRating(priorSrVendorRateQm.getNcOverallFinal());
//        priorNcRating.setNcLotsEval(priorSrVendorRateQm.getNcOverallLots());
//        priorNcRating.setNcPcsEval(priorSrVendorRateQm.getNcOverallPieces());

        return priorNcRating;
    }
   
}