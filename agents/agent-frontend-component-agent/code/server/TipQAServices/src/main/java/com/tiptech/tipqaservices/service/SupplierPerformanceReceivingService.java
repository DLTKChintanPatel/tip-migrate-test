// LINT_TAG B69585D461CD1322198996A6C5E9292CE1250359536E6E8F02F11EFA7E89E88B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SrDeliveryDAO;
import com.tiptech.tipqadatamodel.dao.SrSetupDAO;
import com.tiptech.tipqadatamodel.dao.SupplierPerformanceReceivingDAO;
import com.tiptech.tipqadatamodel.domain.BaseVendorRate;
import com.tiptech.tipqadatamodel.domain.SpDelivery;
import com.tiptech.tipqadatamodel.domain.SpRIDelivery;
import com.tiptech.tipqadatamodel.domain.SpRatingResult;
import com.tiptech.tipqadatamodel.domain.SpSupplierSearch;
import com.tiptech.tipqadatamodel.domain.SrBaseScale;
import com.tiptech.tipqadatamodel.domain.SrDelivery;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.domain.SupplierRIDelivery;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.Comparator;
import java.util.Date;
import java.util.EnumSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.function.BiConsumer;
import java.util.function.BinaryOperator;
import java.util.function.Function;
import java.util.function.Supplier;
import java.util.stream.Collector;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;
import static java.util.stream.Collector.Characteristics.IDENTITY_FINISH;

/**
 *
 * @author mob
 */
@Service(value = "SupplierPerformanceReceivingService")
@Scope("singleton")
public class SupplierPerformanceReceivingService {
    
    final static Logger logger = LogManager.getLogger(SupplierPerformanceReceivingService.class);
    
    @Autowired
    private SupplierPerformanceReceivingDAO supplierPerformanceReceivingDAO;
    
    @Autowired
    private SupplierPerformanceService supplierPerformanceService;
    
    @Autowired
    SrDeliveryDAO srDeliveryDAO;

    @Autowired
    SrSetupDAO srSetupDao;
    
    public List<SupplierRIDelivery> getSupplierRIDeliveryRecords(SpSupplierSearch spSupplierSearch, 
            SrSetup srSetup, List<String> childBusinessUnitList, List<String> businessUnitMBUList,
            Date startDateOfMonth, Date endDateOfMonth,boolean includeChildSuppliers) {
        
        List<SupplierRIDelivery> resultList = supplierPerformanceReceivingDAO.getSupplierRIDeliveryRecords(
             spSupplierSearch, srSetup, startDateOfMonth, endDateOfMonth, childBusinessUnitList, businessUnitMBUList,includeChildSuppliers);
        
        return resultList;
    }
    
    private static final class Summary {
        private BigDecimal piecesQtyEarlySum;
        private BigDecimal piecesQtyLateSum;
        private BigDecimal lotsQtyEarlySum;
        private BigDecimal lotsQtyLateSum;

        public Summary() {
            this.piecesQtyEarlySum = BigDecimal.ZERO;
            this.piecesQtyLateSum = BigDecimal.ZERO;
            this.lotsQtyEarlySum = BigDecimal.ZERO;
            this.lotsQtyLateSum = BigDecimal.ZERO;
        }

        @Override
        public String toString() {
            return "Summary {" +
                    "piecesQtyEarlySum = " + piecesQtyEarlySum +
                    ", piecesQtyLateSum = " + piecesQtyLateSum +
                    ", lotsQtyEarlySum = " + lotsQtyEarlySum +
                    ", lotsQtyLateSum = " + lotsQtyLateSum +
                    '}';
        }
    }
            
    private static class SummaryCollector implements Collector<SrDelivery, Summary, Summary> {
        @Override
        public Supplier<Summary> supplier() {
            return Summary::new;
        }

        @Override
        public BiConsumer<Summary, SrDelivery> accumulator() {
            return (summary, srDelivery) -> {
                summary.piecesQtyEarlySum = summary.piecesQtyEarlySum.add(srDelivery.getQtyEarly());
                summary.piecesQtyLateSum = summary.piecesQtyLateSum.add(srDelivery.getQtyLate());
                summary.lotsQtyEarlySum = summary.lotsQtyEarlySum.add(srDelivery.getLotEarly());
                summary.lotsQtyLateSum = summary.lotsQtyLateSum.add(srDelivery.getLotLate());
            };
        }

        @Override
        public BinaryOperator<Summary> combiner() {
            return (summary, summary1) -> {
                summary.piecesQtyEarlySum = summary.piecesQtyEarlySum.add(summary1.piecesQtyEarlySum);
                summary.piecesQtyLateSum = summary.piecesQtyLateSum.add(summary1.piecesQtyLateSum);
                summary.lotsQtyEarlySum = summary.lotsQtyEarlySum.add(summary1.lotsQtyEarlySum);
                summary.lotsQtyLateSum = summary.lotsQtyLateSum.add(summary1.lotsQtyLateSum);
                return summary;
            };
        }

        @Override
        public Function<Summary, Summary> finisher() {
            return Function.identity();
        }

        @Override
        public Set<Collector.Characteristics> characteristics() {
            return EnumSet.of(IDENTITY_FINISH);
        }
    }      

    private void calculateRIDeliveryResult(SrSetup srSetup, SpRIDelivery riDeliveryRating, 
            List<SrDelivery> srDeliveryList, List<SupplierRIDelivery> riDeliveryList) {
        
        SpDelivery deliveryPieces = riDeliveryRating.getDeliveryPieces();
        SpDelivery deliveryLots = riDeliveryRating.getDeliveryLots();

        final Collector<SrDelivery, Summary, Summary> collector = new SummaryCollector();
        final Map<Integer, Summary> groupSummary = srDeliveryList.stream()
                .collect(Collectors.groupingBy((srDel) -> -1, collector));
        
        groupSummary.entrySet().stream().forEach(logger::debug);
        
        Summary summary = (Summary)groupSummary.get(-1);

        if (summary == null) {
            summary = new Summary();
        }
        
        
        //Pieces Qty Total = Sum of srLotQty in riDeliveryList (List<SupplierRIDelivery>)
        deliveryPieces.setQtyTotal(riDeliveryList.stream()
                                    .map(SupplierRIDelivery::getSrLotQty)
                                    .filter(Objects::nonNull)
                                    .reduce(BigDecimal.ZERO, BigDecimal::add));
        
        //Pieces Qty Early = Sum of qtyEarly in srDeliveryList (List<SrDelivery>)
        deliveryPieces.setQtyEarly(summary.piecesQtyEarlySum);

        //Pieces Qty Late = Sum of qtyLate in srDeliveryList (List<SrDelivery>)
        deliveryPieces.setQtyLate(summary.piecesQtyLateSum);

        deliveryPieces.calculateEarly();
        deliveryPieces.calculateLate();
        deliveryPieces.calculateOnTime();

        //Lots Qty Total = size of riDeliveryList (List<SupplierRIDelivery>)
        deliveryLots.setQtyTotal(new BigDecimal(riDeliveryList.stream().count()));
        
        //Lots Qty Early = Sum of lotEarly in srDeliveryList (List<SrDelivery>)
        deliveryLots.setQtyEarly(summary.lotsQtyEarlySum);
        
        //Lots Qty Late = Sum of lotLate in srDeliveryList (List<SrDelivery>)
        deliveryLots.setQtyLate(summary.lotsQtyLateSum);
        
        deliveryLots.calculateEarly();
        deliveryLots.calculateLate();
        deliveryLots.calculateOnTime();
        
        if (deliveryLots.getQtyTotal().compareTo(BigDecimal.ZERO) > 0) {
            riDeliveryRating.setWeightPieces(new BigDecimal(srSetup.getRiDelivPieces()));
            riDeliveryRating.setWeightLots( srSetup.getRiDelivLots() != null ? new BigDecimal(srSetup.getRiDelivLots()) : BigDecimal.ZERO);
            riDeliveryRating.calculate(deliveryPieces.getResultOnTime(), deliveryLots.getResultOnTime());
        }
        
    }

    private List<SupplierRIDelivery> calculateReceivingDelivery(SpSupplierSearch spSupplierSearch,
            SupplierPerformanceRequestDTO request, SrSetup srSetup, SpRatingResult spSupplierRatingResult,
            List<SrDelivery> srDeliveries, List<String> childBusinessUnitList, 
            List<String> businessUnitMBUList, Date startDateOfMonth, Date endDateOfMonth, boolean doNotCalculateRating,boolean includeChildSuppliers) throws Exception {

        
        SpRIDelivery riDeliveryRating = spSupplierRatingResult.getRiDelivery();
        SpDelivery deliveryPieces = riDeliveryRating.getDeliveryPieces();
        SpDelivery deliveryLots = riDeliveryRating.getDeliveryLots();

        List<SrBaseScale> srBaseScales = srSetupDao.getBaseSrScale(EnumTypes.SUPPLIER_PERFORMANCE_SR_SCALE_TYPE.RECEIVE,
                srSetup.getSrCategory(), request.getBusinessUnit());
                    
        List<SupplierRIDelivery> resultList = getSupplierRIDeliveryRecords(spSupplierSearch, 
                srSetup, childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth,includeChildSuppliers);
        
        resultList.sort(Comparator.comparing(SupplierRIDelivery::toString));
        
        String prevReceiverNum = "";
        for (SupplierRIDelivery dto : resultList) {
            SrDelivery delivery = new SrDelivery();

            if (!prevReceiverNum.equals(dto.getReceiverNum()) && !doNotCalculateRating) {
                srDeliveryDAO.deleteSrDelivery(dto.getReceiverNum(), dto.getBusinessUnit());
            }

//                String excludedProperties = null;
//                if (!request.getIncludeSiteLevelRating()) {
//                    excludedProperties = "siteCode";
//                }
            BeanUtils.copyProperties(dto, delivery /*, excludedProperties*/);

            delivery.setSrCategory(srSetup.getSrCategory());
            delivery.setSrCategoryRev(srSetup.getSrCategoryRev());

            Date dateDeadline = null;
            if (srSetup.getUseRecDateMRP().equals("T")) {
                dateDeadline = dto.getDueDate();
            }
            else if (srSetup.getUseRecDatePromised().equals("T")) {
                dateDeadline = dto.getDateOrgPromised();
            }
            else if (srSetup.getUseRecDateScheduled().equals("T")) {
                dateDeadline = dto.getScheduleDate();
            }

            if (isNull(dateDeadline) && srSetup.getNullDateOntime().equals("T")) {  //treat null date on-time
                dateDeadline = dto.getDateRec();
            }

            if ((dto.getDateRec().compareTo(startDateOfMonth) >= 0) && (dto.getDateRec().before(endDateOfMonth))) {
                BigDecimal scaleFactor = supplierPerformanceService.getEarlyLateDays(delivery,
                        srBaseScales, dateDeadline, dto.getDateRec(), srSetup.getBusinessUnit(),
                        srSetup.getSrCategory(), srSetup.getWinOrScaleDel(), srSetup.getEarlyShipDays(),
                        srSetup.getLateShipDays(), srSetup.getUseWorkDays());

                delivery.setRatingFactor(scaleFactor);

                // if daysEarlyLate = 0 then no late or early
                if (delivery.getDaysLate().compareTo(BigDecimal.ZERO) > 0) {
                    delivery.setQtyLate(dto.getSrLotQty().multiply(scaleFactor));
                    delivery.setLotLate(scaleFactor);  //1*RatingFactor
                }
                else {
                    delivery.setQtyLate(BigDecimal.ZERO);
                    delivery.setLotLate(BigDecimal.ZERO);
                }

                if (delivery.getDaysEarly().compareTo(BigDecimal.ZERO) > 0) {
                    delivery.setQtyEarly(dto.getSrLotQty().multiply(scaleFactor));
                    delivery.setLotEarly(scaleFactor);  //1*RatingFactor
                }
                else {
                    delivery.setQtyEarly(BigDecimal.ZERO);
                    delivery.setLotEarly(BigDecimal.ZERO);
                }

                //populate SR_DELIVERY based on return value.
                if(!doNotCalculateRating){
                    srDeliveryDAO.saveSrDelivery(delivery);
                }
                srDeliveries.add(delivery);
            }
            prevReceiverNum = dto.getReceiverNum();
            //copy result back to the DTO to send back to UI
            BeanUtils.copyProperties(delivery, dto);
            if((dto.getDaysLate() == null || dto.getDaysLate().compareTo(BigDecimal.ZERO) == 0) && (dto.getDaysEarly() == null || dto.getDaysEarly().compareTo(BigDecimal.ZERO) == 0)) {
                dto.setStatus("Ontime");
            } else if(dto.getDaysLate() != null && dto.getDaysLate().compareTo(BigDecimal.ZERO) > 0) {
                dto.setStatus(dto.getDaysLate()+ " Days Late");
            } else if(dto.getDaysEarly() != null && dto.getDaysEarly().compareTo(BigDecimal.ZERO) > 0) {
                dto.setStatus(dto.getDaysEarly()+ " Days Early");
            }
    }

    calculateRIDeliveryResult(srSetup, riDeliveryRating, srDeliveries, resultList);

    logger.debug("QTY_TOTAL: " + deliveryPieces.getQtyTotal());
    logger.debug("QTY_EARLY: " + deliveryPieces.getQtyEarly());
    logger.debug("QTY_LATE: " + deliveryPieces.getQtyLate());
    logger.debug("LOT_TOTAL: " + deliveryLots.getQtyTotal());
    logger.debug("LOT_EARLY: " + deliveryLots.getQtyEarly());
    logger.debug("LOT_LATE: " + deliveryLots.getQtyLate());

    logger.debug("Pieces>PERCENT_EARLY: " + deliveryPieces.getResultEarly());
    logger.debug("Pieces>PERCENT_LATE: " + deliveryPieces.getResultLate());
    logger.debug("Pieces>PERCENT_OnTime: " + deliveryPieces.getResultOnTime());
    logger.debug("Lots>PERCENT_EARLY: " + deliveryLots.getResultEarly());
    logger.debug("Lots>PERCENT_LATE: " + deliveryLots.getResultLate());
    logger.debug("Lots>PERCENT_OnTime: " + deliveryLots.getResultOnTime());

    logger.debug("FinalRating>RI_DELIVERY: " + riDeliveryRating.getResult());

        if (resultList.size() > 0) {
            riDeliveryRating.setActivity(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.RECEIVE);
        }
        else if (supplierPerformanceService.isSupplierActivityDormant(spSupplierSearch, 
                request, srSetup, false, EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.RECEIVE, null)) {
            riDeliveryRating.setActivity(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.DORMANT);
        }
        else {
            riDeliveryRating.setActivity(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE);
        }
            
        return resultList;
    }

    public List<SupplierRIDelivery> executeRIDeliveryRating(SpSupplierSearch spSupplierSearch, 
            SupplierPerformanceRequestDTO request, SrSetup srSetup, SpRatingResult spSupplierRatingResult, 
            List<SrDelivery> srDeliveries, List<String> childBusinessUnitList, List<String> businessUnitMBUList,
            Date startDateOfMonth, Date endDateOfMonth, boolean doNotCalculateRating,boolean includeChildSuppliers) throws Exception {
                
        List<SupplierRIDelivery> riDeliveries = calculateReceivingDelivery(
                spSupplierSearch, request, srSetup, spSupplierRatingResult, 
                srDeliveries, childBusinessUnitList, businessUnitMBUList,
                startDateOfMonth, endDateOfMonth, doNotCalculateRating,includeChildSuppliers);

        return riDeliveries;
    }
    
    public void executeRISiteDeliveryRating(SpSupplierSearch spSupplierSearch,
            SupplierPerformanceRequestDTO request, SrSetup srSetup, List<SupplierRIDelivery> riDeliveries, 
            List<SrDelivery> srDeliveries, String supplierSite, SpRatingResult spSiteRatingResult) throws Exception {
        
            SpRIDelivery riSiteDeliveryRating = spSiteRatingResult.getRiDelivery();
            //Resuse the riDeliveries from the parent and filter for each supplier site
            List<SupplierRIDelivery> riSiteDeliveries = riDeliveries.stream().filter(del ->
                                        !isNull(del.getSiteCode()) && del.getSiteCode().equals(supplierSite))
                                    .collect(Collectors.toList());
            if ((!isNull(riSiteDeliveries)) && (riSiteDeliveries.size() > 0)) {
                calculateRIDeliveryResult(srSetup, riSiteDeliveryRating, srDeliveries, riSiteDeliveries);

                if (riSiteDeliveries.size() > 0) {
                    riSiteDeliveryRating.setActivity(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.RECEIVE);
                }
                else if (supplierPerformanceService.isSupplierActivityDormant(spSupplierSearch, 
                        request, srSetup, true, EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.RECEIVE, supplierSite)) {
                    riSiteDeliveryRating.setActivity(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.DORMANT);
                }
                else {
                    riSiteDeliveryRating.setActivity(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE);
                }
            }
    }
    
    public SpRIDelivery getPriorMonthDeliveryRating(BaseVendorRate priorBaseVendorRate) {
        SpRIDelivery priorRIDeliveryRating = new SpRIDelivery();
        SpDelivery deliveryPieces = priorRIDeliveryRating.getDeliveryPieces();
        SpDelivery deliveryLots = priorRIDeliveryRating.getDeliveryLots();

        deliveryPieces.setQtyTotal(priorBaseVendorRate.getQtyTotal());
        deliveryPieces.setQtyEarly(priorBaseVendorRate.getQtyEarly());
        deliveryPieces.setQtyLate(priorBaseVendorRate.getQtyLate());
        deliveryLots.setQtyTotal(priorBaseVendorRate.getLotTotal());
        deliveryLots.setQtyEarly(priorBaseVendorRate.getLotEarly());
        deliveryLots.setQtyLate(priorBaseVendorRate.getLotLate());
        deliveryPieces.setResultEarly(priorBaseVendorRate.getPercentEarly());
        deliveryPieces.setResultLate(priorBaseVendorRate.getPercentLate());
        priorRIDeliveryRating.setResult(priorBaseVendorRate.getRiDelivery());

        return priorRIDeliveryRating;
    }
   
    
}
