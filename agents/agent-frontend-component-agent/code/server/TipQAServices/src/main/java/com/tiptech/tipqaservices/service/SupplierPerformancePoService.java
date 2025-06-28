// LINT_TAG 2524474ACEAC19068A983A7873B8E086EF80EA20A697E9B26256A955704D8B5B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GWorkDaysDAO;
import com.tiptech.tipqadatamodel.dao.PoDeliveryDAO;
import com.tiptech.tipqadatamodel.dao.SrSetupDAO;
import com.tiptech.tipqadatamodel.dao.SupplierPerformancePoDAO;
import com.tiptech.tipqadatamodel.domain.PoDelivery;
import com.tiptech.tipqadatamodel.domain.SpPoDelivery;
import com.tiptech.tipqadatamodel.domain.SpRatingResult;
import com.tiptech.tipqadatamodel.domain.SpSupplierSearch;
import com.tiptech.tipqadatamodel.domain.SpxDelivery;
import com.tiptech.tipqadatamodel.domain.SrBaseScale;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.domain.SrVendorRateQm;
import com.tiptech.tipqadatamodel.domain.SupplierPODelivery;
import com.tiptech.tipqadatamodel.domain.SupplierPORecord;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.EnumSet;
import java.util.List;
import java.util.Map;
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
@Service(value = "SupplierPerformancePoService")
@Scope("singleton")
public class SupplierPerformancePoService {
    
    final static Logger logger = LogManager.getLogger(SupplierPerformancePoService.class);
    
    @Autowired
    private SupplierPerformancePoDAO supplierPerformancePoDAO;
    
    @Autowired
    private SupplierPerformanceService supplierPerformanceService;
    
    @Autowired
    GWorkDaysDAO gWorkDaysDAO;
    
    @Autowired
    PoDeliveryDAO poDeliveryDAO;

    @Autowired
    SrSetupDAO srSetupDao;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    public List<SupplierPORecord> getSupplierPORecords(SpSupplierSearch spSupplierSearch, 
            SrSetup srSetup, List<String> childBusinessUnitList, List<String> businessUnitMBUList,
            Date startDateOfMonth, Date endDateOfMonth, String whichDueDate, boolean includeChildSuppliers) {
        
        List<SupplierPORecord> poList = new ArrayList();
        
        /* Current Month PO Records */
        poList.addAll(supplierPerformancePoDAO.getSupplierPORecords(spSupplierSearch, srSetup,
             startDateOfMonth, endDateOfMonth, childBusinessUnitList, businessUnitMBUList, whichDueDate, false, includeChildSuppliers));
        
        /* Prior perid outstanding PO Records (prior months)*/
        poList.addAll(supplierPerformancePoDAO.getSupplierPORecords(spSupplierSearch, srSetup,
             startDateOfMonth, endDateOfMonth, childBusinessUnitList, businessUnitMBUList, whichDueDate, true, includeChildSuppliers));
        
        return poList;
    }
    
    private static final class Summary {
        private BigDecimal qtyReceivedSum;
        private BigDecimal qtyEarlySum;
        private BigDecimal qtyLateSum;
        private BigDecimal qtyOrderedSum;

        public Summary() {
            this.qtyReceivedSum = BigDecimal.ZERO;
            this.qtyEarlySum = BigDecimal.ZERO;
            this.qtyLateSum = BigDecimal.ZERO;
            this.qtyOrderedSum = BigDecimal.ZERO;
        }

        @Override
        public String toString() {
            return "Summary {" +
                    "qtyReceivedSum = " + qtyReceivedSum +
                    ", qtyEarlySum = " + qtyEarlySum +
                    ", qtyLateSum = " + qtyLateSum +
                    ", qtyOrderedSumByPONumMap = " + qtyOrderedSum +
                    '}';
        }
    }
            
    private static class SummaryCollector implements Collector<SupplierPODelivery, Summary, Summary> {
        @Override
        public Supplier<Summary> supplier() {
            return Summary::new;
        }

        @Override
        public BiConsumer<Summary, SupplierPODelivery> accumulator() {
            return (summary, po) -> {
                
                summary.qtyReceivedSum = summary.qtyReceivedSum.add(po.getQtyReceived());
                summary.qtyEarlySum = summary.qtyEarlySum.add(po.getQtyEarly());
                summary.qtyLateSum = summary.qtyLateSum.add(po.getQtyLate());
                summary.qtyOrderedSum = summary.qtyOrderedSum.add(po.getQtyOrdered());
            };
        }

        @Override
        public BinaryOperator<Summary> combiner() {
            return (summary, summary1) -> {
                summary.qtyReceivedSum = summary.qtyReceivedSum.add(summary1.qtyReceivedSum);
                summary.qtyEarlySum = summary.qtyEarlySum.add(summary1.qtyEarlySum);
                summary.qtyLateSum = summary.qtyLateSum.add(summary1.qtyLateSum);
                summary.qtyOrderedSum = summary.qtyOrderedSum.add(summary1.qtyOrderedSum);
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

    private void calculatePODeliveryResult(SrSetup srSetup, SpPoDelivery poDeliveryRating, //NOPMD
            List<SupplierPODelivery> poDeliveries) {
        
        SpxDelivery deliveryPieces = poDeliveryRating.getDeliveryPieces();

        final Collector<SupplierPODelivery, Summary, Summary> collector = new SummaryCollector();
        final Map<Integer, Summary> groupSummary = poDeliveries.stream()
                .collect(Collectors.groupingBy((po) -> -1, collector));
        
        groupSummary.entrySet().stream().forEach(logger::debug);
        
        Summary summary = (Summary)groupSummary.get(-1);

        if(summary == null) {
            summary = new Summary();
        }
        
        /* Pieces Qty Total = Sum of qtyReceived in poDeliveries (List<SupplierPODelivery>) */
        deliveryPieces.setQtyTotal(summary.qtyReceivedSum);
        
        /* Pieces Qty Early = Sum of qtyEarly in poDeliveries (List<SupplierPODelivery>) */
        deliveryPieces.setQtyEarly(summary.qtyEarlySum);

        /* Pieces Qty Late = Sum of qtyLate in poDeliveries (List<SupplierPODelivery>) */
        deliveryPieces.setQtyLate(summary.qtyLateSum);

        deliveryPieces.setQtyOrdered(summary.qtyOrderedSum);

        deliveryPieces.calculateEarly();
        deliveryPieces.calculateLate();
        deliveryPieces.calculateOnTime(summary.qtyOrderedSum);
        //deliveryPieces.calculateOnTime();

        deliveryPieces.calculateOutstanding();
        deliveryPieces.calculateResultOutstanding();


        if (poDeliveries.size() > 0) {
            poDeliveryRating.calculate(deliveryPieces.getQtyEarly(), deliveryPieces.getQtyLate(), deliveryPieces.getQtyOrdered());
            //poDeliveryRating.calculate(deliveryPieces.getQtyTotal(), deliveryPieces.getQtyOrdered());

            //poDeliveryRating.calculate(deliveryPieces.getResultOnTime(), deliveryPieces.getQtyOrdered());

            //poDeliveryRating.setWeightPieces(srSetup.getPoLineDeliveryWeight());
            //poDeliveryRating.calculate(deliveryPieces.getResultOutstanding());
            ////poDeliveryRating.calculate(deliveryPieces.getResultOnTime());
        }
    }

    /*
//    private void calculatePODeliveryResult(SrSetup srSetup, SpPoDelivery poDeliveryRating, 
//            List<SupplierPODelivery> poDeliveries) {
//        
//        SpxDelivery deliveryPieces = poDeliveryRating.getDeliveryPieces();
//
//        /* Pieces Qty Total = Sum of qtyReceived in poDeliveries (List<SupplierPODelivery>) */
//        deliveryPieces.setQtyTotal(poDeliveries.stream()
//                                    .map(SupplierPODelivery::getQtyReceived)
//                                    .reduce(BigDecimal.ZERO, BigDecimal::add));
//        
//        /* Pieces Qty Early = Sum of qtyEarly in poDeliveries (List<SupplierPODelivery>) */
//        deliveryPieces.setQtyEarly(poDeliveries.stream()
//                                    .map(SupplierPODelivery::getQtyEarly)
//                                    .reduce(BigDecimal.ZERO, BigDecimal::add));
//
//        /* Pieces Qty Late = Sum of qtyLate in poDeliveries (List<SupplierPODelivery>) */
//        deliveryPieces.setQtyLate(poDeliveries.stream()
//                                    .map(SupplierPODelivery::getQtyLate)
//                                    .reduce(BigDecimal.ZERO, BigDecimal::add));
//
//        deliveryPieces.calculateEarly();
//        deliveryPieces.calculateLate();
//        deliveryPieces.calculateOnTime();
//
//        deliveryPieces.setQtyOrdered(poDeliveries.stream()
//                                    .map(SupplierPODelivery::getQtyOrdered)
//                                    .reduce(BigDecimal.ZERO, BigDecimal::add));
//        deliveryPieces.calculateOutstanding();
//        deliveryPieces.calculateResultOutstanding();
//
//
//        if (poDeliveries.size() > 0) {
//            poDeliveryRating.setWeightPieces(new BigDecimal(srSetup.getRiWeightPieces()));
//            poDeliveryRating.calculate(deliveryPieces.getResultOutstanding());
//            //poDeliveryRating.calculate(deliveryPieces.getResultOnTime());
//        }
//        
//    }
//    */

    private void aggregatePOList(Map.Entry<List<String>, List<SupplierPORecord>> poMap, 
            List<SupplierPODelivery> poDeliveries, Boolean ratingBySite, boolean isFromInterface) throws Exception {
        
        if (!isNull(poMap.getValue()) && !poMap.getValue().isEmpty()) {
            SupplierPODelivery delivery = new SupplierPODelivery();
            SupplierPORecord poRec = (SupplierPORecord)poMap.getValue().get(0);
            delivery.setBusinessUnit(poRec.getBusinessUnit());
            delivery.setPoNumber(poRec.getPoNumber());
            delivery.setReleaseNum(poRec.getReleaseNum());
            delivery.setPoLine(poRec.getLineNumber());
            delivery.setShipmentNum(poRec.getShipmentNum());
            delivery.setSiteCode(poRec.getSiteCode());
            delivery.setSupplier(poRec.getSupplier());
            //delivery.setSiteCode(ratingBySite ? poRec.getSiteCode() : "N/A");
            delivery.setDateMrpPromised(poRec.getDateMrpPromised());
            delivery.setDateOrgPromised(poRec.getDateOrgPromised());
            delivery.setScheduleDate(poRec.getScheduleDate());
            delivery.setQtyOrdered(poRec.getShipmentQty());
            delivery.setQtyReceived(poMap.getValue().stream().map(SupplierPORecord::getSrLotQty)
                                .reduce(BigDecimal.ZERO, BigDecimal::add));
            delivery.setDaysEarly(poMap.getValue().stream().map(SupplierPORecord::getDaysEarly)
                                .reduce(BigDecimal.ZERO, BigDecimal::add));
            delivery.setDaysLate(poMap.getValue().stream().map(SupplierPORecord::getDaysLate)
                                .reduce(BigDecimal.ZERO, BigDecimal::add));
            delivery.setQtyEarly(poMap.getValue().stream().map(SupplierPORecord::getQtyEarly)
                                .reduce(BigDecimal.ZERO, BigDecimal::add));

            delivery.calculateOutstanding();

            delivery.setQtyLate(poMap.getValue().stream().map(SupplierPORecord::getQtyLate)
                                .reduce(BigDecimal.ZERO, BigDecimal::add));

            if ((delivery.getDaysLate().compareTo(BigDecimal.ZERO) > 0) && (delivery.getQtyLate().compareTo(BigDecimal.ZERO) <= 0)) {
                delivery.setQtyLate(delivery.getQtyOutstanding());
            }
            
            delivery.calculatePartialCredit();

            poDeliveries.add(delivery.clone());
            PoDelivery poDelivery = new PoDelivery();

            BeanUtils.copyProperties(delivery, poDelivery);
            if (!ratingBySite) {
                String defaultSiteCode = !isFromInterface ? userInfo.getDefaultSiteCode() : "N/A";
                poDelivery.setSiteCode(defaultSiteCode);
            }

            poDeliveryDAO.savePoDelivery(poDelivery);

        }
    }

    private List<SupplierPODelivery> calculatePODelivery(SpSupplierSearch spSupplierSearch,
            SupplierPerformanceRequestDTO request, SrSetup srSetup, SpRatingResult spSupplierRatingResult,
            List<String> childBusinessUnitList, List<String> businessUnitMBUList, 
            Date startDateOfMonth, Date endDateOfMonth, boolean includeChildSuppliers, boolean isFromInterface) throws Exception {
        
        List<SupplierPODelivery> poDeliveries = new ArrayList<>();
        SpPoDelivery poDeliveryRating = spSupplierRatingResult.getPoDelivery();
        SpxDelivery deliveryPieces = poDeliveryRating.getDeliveryPieces();
        PoDelivery poDelivery = new PoDelivery();

        List<SrBaseScale> srBaseScales = srSetupDao.getBaseSrScale(EnumTypes.SUPPLIER_PERFORMANCE_SR_SCALE_TYPE.PO,
                srSetup.getSrCategory(), request.getBusinessUnit());
                    
        String whichDueDate;
        if ("T".equals(srSetup.getUsePoDateMRP())) {
            whichDueDate = "M";  /* date_(M)rp_needed */
        }
        else if ("T".equals(srSetup.getUsePoDatePromised())) {
            whichDueDate = "P";  /* date_org_(P)romised */
        }
        else {  /* Default */
            whichDueDate = "S";  /* (S)chedule_date */
        }

        List<SupplierPORecord> poRecords = getSupplierPORecords(spSupplierSearch, srSetup,
                childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth, whichDueDate, includeChildSuppliers);
        
        if (!StringHelper.isNullorEmpty(srSetup.getPoRateMethod()) && (srSetup.getPoEarlyShipDays() != null || srSetup.getPoLateShipDays() != null)) {
            Date now = dateUtils.getCurrentUTCDate();
            for (SupplierPORecord po : poRecords) {
                
                Date dateDeadline = null;
                if (srSetup.getUseRecDateMRP().equals("T")) {
                    dateDeadline = po.getDateMrpPromised();
                }
                else if (srSetup.getUseRecDatePromised().equals("T")) {
                    dateDeadline = po.getDateOrgPromised();
                }
                else if (srSetup.getUseRecDateScheduled().equals("T")) {
                    dateDeadline = po.getScheduleDate();
                }

                /* treat null date on-time */
                if (isNull(dateDeadline) && srSetup.getNullDateOntime().equals("T")) {
                    dateDeadline = po.getProcessDate();
                }
                
                /* To determine late/early:
                    For current period, use date received
                    For prior outstanding period, use last day of the current reporting period
                */

                Date dateTarget = ("C".equals(po.getPoPeriod()) ? (po.getDateRec() == null ? now : po.getDateRec()) : endDateOfMonth);
                BigDecimal scaleFactor = supplierPerformanceService.getEarlyLateDays(poDelivery, 
                        srBaseScales, dateDeadline, dateTarget, srSetup.getBusinessUnit(), 
                            srSetup.getSrCategory(), srSetup.getPoRateMethod(), srSetup.getPoEarlyShipDays(), 
                            srSetup.getPoLateShipDays(), srSetup.getUseWorkDays());

                /* if daysEarlyLate = 0 then no late or early */
                if (poDelivery.getDaysLate().compareTo(BigDecimal.ZERO) > 0) {
                    poDelivery.setQtyLate(po.getSrLotQty().multiply(scaleFactor));
                }
                else {
                    poDelivery.setQtyLate(BigDecimal.ZERO);
                }
                
                if (poDelivery.getDaysEarly().compareTo(BigDecimal.ZERO) > 0) {
                    poDelivery.setQtyEarly(po.getSrLotQty().multiply(scaleFactor));
                }
                else {
                    poDelivery.setQtyEarly(BigDecimal.ZERO);
                }
                
                po.setQtyEarly(poDelivery.getQtyEarly());
                po.setQtyLate(poDelivery.getQtyLate());
                po.setDaysEarly(poDelivery.getDaysEarly());
                po.setDaysLate(poDelivery.getDaysLate());
            }

            /* group by poNumber, releaseNum, poLine, and shipmentNum */
            Map<List<String>, List<SupplierPORecord>> groupByPoMap =
                poRecords.stream().collect(Collectors.groupingBy(p -> {
                    return new ArrayList<String>(Arrays.asList(p.getPoNumber(), 
                                                                Long.toString(p.getReleaseNum()), 
                                                                Long.toString(p.getLineNumber()), 
                                                                Long.toString(p.getShipmentNum())));
                }));

            groupByPoMap.entrySet().stream().forEach(poMap -> {
                try {
                    aggregatePOList(poMap, poDeliveries, false, isFromInterface);
                }
                catch (Exception e) {
                    logger.error(e.getMessage(), e);
                }
            });
            
            //e.g. grouping and summing of shipment qty
            //Map<List<String>,BigDecimal> groupSumShipQty = poRecords.stream().collect(Collectors.groupingBy((SupplierPORecord p) -> 
            //        new ArrayList<>(Arrays.asList(p.getPoNumber(), Long.toString(p.getReleaseNum()), Long.toString(p.getLineNumber()), Long.toString(p.getShipmentNum()))), 
            //                        Collectors.reducing(BigDecimal.ZERO, SupplierPORecord::getShipmentQty, BigDecimal::add)
            //    ));
            
            calculatePODeliveryResult(srSetup, poDeliveryRating, poDeliveries);
            
            logger.debug("QTY_TOTAL: " + deliveryPieces.getQtyTotal());
            logger.debug("QTY_EARLY: " + deliveryPieces.getQtyEarly());
            logger.debug("QTY_LATE: " + deliveryPieces.getQtyLate());

            logger.debug("PERCENT_EARLY: " + deliveryPieces.getResultEarly());
            logger.debug("PERCENT_LATE: " + deliveryPieces.getResultLate());
            logger.debug("PERCENT_OnTime: " + deliveryPieces.getResultOnTime());

            logger.debug("QtyOrdered: " + deliveryPieces.getQtyOrdered());
            logger.debug("QtyOutstanding: " + deliveryPieces.getQtyOutstanding());
            logger.debug("PERCENT_QtyOutstanding: " + deliveryPieces.getResultOutstanding());
            
            logger.debug("FinalRating>PO_DELIVERY: " + poDeliveryRating.getResult());
        }

        if (poRecords.size() > 0) {
            poDeliveryRating.setActivity(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.PO);
        }
        else if (supplierPerformanceService.isSupplierActivityDormant(spSupplierSearch, 
                request, srSetup, false, EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.PO, null)) {
            poDeliveryRating.setActivity(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.DORMANT);
        }
        else {
            poDeliveryRating.setActivity(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE);
        }
            
        return poDeliveries;
    }
    
    public List<SupplierPODelivery> executePoDeliveryRating(SpSupplierSearch spSupplierSearch, 
            SupplierPerformanceRequestDTO request, SrSetup srSetup, SpRatingResult spSupplierRatingResult, 
            List<String> childBusinessUnitList, List<String> businessUnitMBUList,
            Date startDateOfMonth, Date endDateOfMonth, boolean includeChildSuppliers, boolean isFromInterface) throws Exception {
                
        List<SupplierPODelivery> poDeliveries = calculatePODelivery(spSupplierSearch, request,
                srSetup, spSupplierRatingResult, childBusinessUnitList, businessUnitMBUList, 
                startDateOfMonth, endDateOfMonth, includeChildSuppliers, isFromInterface);

        return poDeliveries;
    }
    
    public void executePoSiteDeliveryRating(SpSupplierSearch spSupplierSearch,
            SupplierPerformanceRequestDTO request, SrSetup srSetup, List<SupplierPODelivery> poDeliveries, 
            String supplierSite, SpRatingResult spSiteRatingResult) throws Exception {
        
            SpPoDelivery poSiteDeliveryRating = spSiteRatingResult.getPoDelivery();
            /* Resuse the poDeliveries from the parent and filter for each supplier site */
            List<SupplierPODelivery> poSiteDeliveries = poDeliveries.stream().filter(del ->
                                        !isNull(del.getSiteCode()) && del.getSiteCode().equals(supplierSite))
                                    .collect(Collectors.toList());
            
            poSiteDeliveries.stream().forEach(delivery -> {
                try {
                    PoDelivery poDelivery = new PoDelivery();

                    BeanUtils.copyProperties(delivery, poDelivery);
                        poDeliveryDAO.savePoDelivery(poDelivery);
                }
                catch (Exception e) {
                    logger.error(e.getMessage(), e);
                }
            });

            if ((!isNull(poSiteDeliveries)) && (poSiteDeliveries.size() > 0)) {
                calculatePODeliveryResult(srSetup, poSiteDeliveryRating, poSiteDeliveries);

                if (poSiteDeliveries.size() > 0) {
                    poSiteDeliveryRating.setActivity(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.PO);
                }
                else if (supplierPerformanceService.isSupplierActivityDormant(
                        spSupplierSearch, request, srSetup, true, EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.PO, supplierSite)) {
                    poSiteDeliveryRating.setActivity(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.DORMANT);
                }
                else {
                    poSiteDeliveryRating.setActivity(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE);
                }
            }
    }
    
    public SpPoDelivery getPriorMonthDeliveryRating(SrVendorRateQm priorSrVendorRateQm) {
        SpPoDelivery priorPoDeliveryRating = new SpPoDelivery();
//        SpxDelivery deliveryPieces = priorPoDeliveryRating.getDeliveryPieces();
//        deliveryPieces.setQtyTotal(priorSrVendorRateQm.getPoQtyReceived());
//        deliveryPieces.setQtyOrdered(priorSrVendorRateQm.getPoQtyOrdered());
//        deliveryPieces.setQtyOutstanding(priorSrVendorRateQm.getPoQtyOutstanding());
//        deliveryPieces.setQtyEarly(priorSrVendorRateQm.getPoQtyEarly());
//        deliveryPieces.setQtyLate(priorSrVendorRateQm.getPoQtyLate());
//        deliveryPieces.setResultOutstanding(priorSrVendorRateQm.getPoPercentOutstanding());
//        deliveryPieces.setResultEarly(priorSrVendorRateQm.getPoPercentEarly());
//        deliveryPieces.setResultLate(priorSrVendorRateQm.getPoPercentLate());

        /**Carry forward only final rating not other things such as quantities**/
        priorPoDeliveryRating.setResult(priorSrVendorRateQm.getPoDelivery());

        return priorPoDeliveryRating;
    }
   
}
