/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GWorkDaysDAO;
import com.tiptech.tipqadatamodel.dao.SrDeliveryDAO;
import com.tiptech.tipqadatamodel.dao.SrSetupDAO;
import com.tiptech.tipqadatamodel.dao.SupplierPerformanceReceivingDAO;
import com.tiptech.tipqadatamodel.domain.BaseDelivery;
import com.tiptech.tipqadatamodel.domain.BaseVendorRate;
import com.tiptech.tipqadatamodel.domain.GVendorSites;
import com.tiptech.tipqadatamodel.domain.SpDelivery;
import com.tiptech.tipqadatamodel.domain.SpRIDelivery;
import com.tiptech.tipqadatamodel.domain.SpRatingResult;
import com.tiptech.tipqadatamodel.domain.SrDelScale;
import com.tiptech.tipqadatamodel.domain.SrDelivery;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import com.tiptech.tipqadatamodel.domain.SupplierRIDelivery;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Objects;
import static java.util.Objects.isNull;
import java.util.stream.Collectors;
import org.springframework.beans.BeanUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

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
    GWorkDaysDAO gWorkDaysDAO;
    
    @Autowired
    SrDeliveryDAO srDeliveryDAO;

    @Autowired
    SrSetupDAO srSetupDao;
    
    public List<SupplierRIDelivery> getSupplierRIDeliveryRecords(SupplierPerformanceRequestDTO request, 
            SrSetup srSetup, List<String> childBusinessUnitList, List<String> businessUnitMBUList,
            Date startDateOfMonth, Date endDateOfMonth) {
        
        List<SupplierRIDelivery> resultList = supplierPerformanceReceivingDAO.getSupplierRIDeliveryRecords(
             request, srSetup, startDateOfMonth, endDateOfMonth, childBusinessUnitList, businessUnitMBUList);
        
        return resultList;
    }
    
    
    /**
     *
     * Set the days early or late; (+) is days late (-) is days early.
     * MUST be positive for days late and negative for days early. 
     * @param delivery
     * @param srSetup
     * @param delScales
     * @param dateDeadline
     * @param dateRec
     */    
    public void getEarlyLateDays(BaseDelivery delivery, SrSetup srSetup,
            List<SrDelScale> delScales, Date dateDeadline, Date dateRec) {
        
        long daysDiff = gWorkDaysDAO.getNoOfWorkDays(dateDeadline, dateRec, srSetup.getBusinessUnit());
        //long daysDiff = DateUtils.differenceInDays(dateDeadline, dateRec);
        long deviation = 0L;

        // if daysDiff = 0 then no late or early
        delivery.setDaysEarly(BigDecimal.ZERO);
        delivery.setDaysLate(BigDecimal.ZERO);
        BigDecimal scaleFactor = BigDecimal.ONE;
        if (daysDiff > 0) {  //late
            deviation = daysDiff - srSetup.getLateShipDays();
            if (deviation > 0) {
                delivery.setDaysLate(new BigDecimal(deviation));
            }
            if (srSetup.getWinOrScaleDel().equalsIgnoreCase("scale")) {
                scaleFactor = delScales.stream().filter(scale ->
                                        (scale.getSrCategory().equals(srSetup.getSrCategory())) 
                                          && (scale.getDaysEarlyLate() > 0)
                                          && (scale.getDaysEarlyLate() <= daysDiff)
                                          && (scale.getBusinessUnit().equals(srSetup.getBusinessUnit())))
                                       .findFirst()  //orElse(null)
                                       .get().getScaleFactor();
            }
        }
        else if (daysDiff < 0) {  //early
            deviation = daysDiff + srSetup.getEarlyShipDays();
            if (deviation < 0) {
                delivery.setDaysEarly(new BigDecimal(deviation));
            }
            if (srSetup.getWinOrScaleDel().equalsIgnoreCase("scale")) {
                scaleFactor = delScales.stream().filter(scale ->
                                        (scale.getSrCategory().equals(srSetup.getSrCategory())) 
                                          && (scale.getDaysEarlyLate() < 0)
                                          && (scale.getDaysEarlyLate() >= daysDiff)
                                          && (scale.getBusinessUnit().equals(srSetup.getBusinessUnit())))
                                       .findFirst()
                                       .get().getScaleFactor();
            }
        }
        delivery.setRatingFactor(scaleFactor);
    }
    
    private void calculateRIDeliveryResult(SrSetup srSetup, SpRIDelivery riDeliveryRating, 
            List<SrDelivery> srDeliveryList, List<SupplierRIDelivery> riDeliveryList) {
        
        SpDelivery deliveryPieces = riDeliveryRating.getDeliveryPieces();
        SpDelivery deliveryLots = riDeliveryRating.getDeliveryLots();

        //Pieces Qty Total = Sum of srLotQty in riDeliveryList (List<SupplierRIDelivery>)
        deliveryPieces.setQtyTotal(riDeliveryList.stream()
                                    .map(SupplierRIDelivery::getSrLotQty)
                                    .reduce(BigDecimal.ZERO, BigDecimal::add));
        
        //Pieces Qty Early = Sum of qtyEarly in srDeliveryList (List<SrDelivery>)
        deliveryPieces.setQtyEarly(srDeliveryList.stream()
                                    .map(SrDelivery::getQtyEarly)
                                    .reduce(BigDecimal.ZERO, BigDecimal::add));

        //Pieces Qty Late = Sum of qtyLate in srDeliveryList (List<SrDelivery>)
        deliveryPieces.setQtyLate(srDeliveryList.stream()
                                    .map(SrDelivery::getQtyLate)
                                    .reduce(BigDecimal.ZERO, BigDecimal::add));

        deliveryPieces.calculateEarly();
        deliveryPieces.calculateLate();
        deliveryPieces.calculateOnTime();

        //Lots Qty Total = size of riDeliveryList (List<SupplierRIDelivery>)
        deliveryLots.setQtyTotal(new BigDecimal(riDeliveryList.stream().count()));
        
        //Lots Qty Early = Sum of lotEarly in srDeliveryList (List<SrDelivery>)
        deliveryLots.setQtyEarly(srDeliveryList.stream()
                                    .map(SrDelivery::getLotEarly)
                                    .reduce(BigDecimal.ZERO, BigDecimal::add));
        
        //Lots Qty Late = Sum of lotLate in srDeliveryList (List<SrDelivery>)
        deliveryLots.setQtyLate(srDeliveryList.stream()
                                    .map(SrDelivery::getLotLate)
                                    .reduce(BigDecimal.ZERO, BigDecimal::add));
        
        deliveryLots.calculateEarly();
        deliveryLots.calculateLate();
        deliveryLots.calculateOnTime();
        
        if (deliveryLots.getQtyTotal().compareTo(BigDecimal.ZERO) > 0) {
            riDeliveryRating.setWeightPieces(new BigDecimal(srSetup.getRiWeightPieces()));
            riDeliveryRating.setWeightLots(new BigDecimal(srSetup.getRiWeightLots()));
            riDeliveryRating.calculate(deliveryPieces.getResultOnTime(), deliveryLots.getResultOnTime());
        }
        
    }

    public Boolean isRIActivityDormant(SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType, 
            SupplierPerformanceRequestDTO request, SrSetup srSetup, Boolean bySiteCode, 
            EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE activityType) {
        
        Boolean result = false;
        
        String calcByActiveOrCalendar = srSetup.getCalcActiveOrCal();
        long dormantInactiveMonths = srSetup.getDormantInactiveMonths();
        if (dormantInactiveMonths == 0) dormantInactiveMonths = 1;
        
        int startYear = Integer.parseInt(request.getRatingYear());
        int startMonth = Integer.parseInt(request.getRatingMonth());
        
        long targetInactiveMonths;
        if ("A".equals(calcByActiveOrCalendar)) {
            targetInactiveMonths = srSetup.getDormantInactiveMonths();
        }
        else {  //calendar months...use only the month range passed.
            if (dormantInactiveMonths > 1) {  //subtract one because we don't include current month
                targetInactiveMonths = dormantInactiveMonths - 1; 
            }
            else {
                targetInactiveMonths = 1;
            }
        }
        
        Date activityDateLimit = DateUtils.truncate(DateUtils.addOrSubtractMonths(
                DateUtils.getFirstDateOfMonth(startYear, startMonth), -1 * (int)targetInactiveMonths));
        
        //endYear and endMonth are in the past
        int endYear = DateUtils.getYearFromDate(activityDateLimit);
        int endMonth = DateUtils.getMonthFromDate(activityDateLimit);
        
        result = supplierPerformanceReceivingDAO.isSupplerDormant(
                request.getSupplier(), 
                request.getBusinessUnit(), 
                request.getSiteCode(), 
                startYear, 
                startMonth, 
                endYear, 
                endMonth, 
                calcByActiveOrCalendar, 
                calcType, 
                request.getPartNumber(), 
                request.getCommodityCode(),
                bySiteCode,
                activityType);
        
        return result;
    }
    
    private List<SupplierRIDelivery> calculateReceivingDelivery(SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType,
            SupplierPerformanceRequestDTO request, SrSetup srSetup, SpRatingResult spSupplierRatingResult,
            List<SrDelivery> srDeliveries, List<String> childBusinessUnitList, 
            List<String> businessUnitMBUList,Date startDateOfMonth, Date endDateOfMonth) throws Exception {

        
        SpRIDelivery riDeliveryRating = spSupplierRatingResult.getRiDelivery();
        SpDelivery deliveryPieces = riDeliveryRating.getDeliveryPieces();
        SpDelivery deliveryLots = riDeliveryRating.getDeliveryLots();

        List<SrDelScale> delScales = srSetupDao.getRecDeliveryScale(srSetup.getSrCategory(), request.getBusinessUnit());
                    
        List<SupplierRIDelivery> resultList = getSupplierRIDeliveryRecords(request, 
                srSetup, childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth);
        
        String prevReceiverNum = "";
        if (!Objects.isNull(resultList) && !resultList.isEmpty()) {

            for (SupplierRIDelivery dto : resultList) {
                SrDelivery delivery = new SrDelivery();
                
                if (!prevReceiverNum.equals(dto.getReceiverNum())) {
                    srDeliveryDAO.deleteSrDelivery(dto.getReceiverNum(), request.getBusinessUnit());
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

                if (Objects.isNull(dateDeadline) && srSetup.getNullDateOntime().equals("T")) {  //treat null date on-time
                    dateDeadline = dto.getDateRec();
                }

                if ((dto.getDateRec().compareTo(request.getFromDate()) >= 0) && (dto.getDateRec().before(request.getToDate()))) {
                    getEarlyLateDays(delivery, srSetup, delScales, dateDeadline, dto.getDateRec());

                    // if daysEarlyLate = 0 then no late or early
                    if (delivery.getDaysLate().compareTo(BigDecimal.ZERO) > 0) {
                        delivery.setQtyLate(dto.getSrLotQty().multiply(delivery.getRatingFactor()));
                        delivery.setLotLate(delivery.getRatingFactor());  //1*RatingFactor
                    }
                    else {
                        delivery.setQtyLate(BigDecimal.ZERO);
                        delivery.setLotLate(BigDecimal.ZERO);
                    }

                    if (delivery.getDaysEarly().compareTo(BigDecimal.ZERO) > 0) {
                        delivery.setQtyEarly(dto.getSrLotQty().multiply(delivery.getRatingFactor()));
                        delivery.setLotEarly(delivery.getRatingFactor());  //1*RatingFactor
                    }
                    else {
                        delivery.setQtyEarly(BigDecimal.ZERO);
                        delivery.setLotEarly(BigDecimal.ZERO);
                    }

                    //populate SR_DELIVERY based on return value.
                    srDeliveryDAO.saveSrDelivery(delivery);

                    srDeliveries.add(delivery);
                }
                prevReceiverNum = dto.getReceiverNum();
                //copy result back to the DTO to send back to UI
                BeanUtils.copyProperties(delivery, dto);
                logger.debug(delivery);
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
        }    

        if (resultList.size() > 0) {
            riDeliveryRating.setActivity(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.RECEIVE);
        }
        else if (isRIActivityDormant(calcType, request, srSetup, false, EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.RECEIVE)) {
            riDeliveryRating.setActivity(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.DORMANT);
        }
        else {
            riDeliveryRating.setActivity(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE);
        }
            
        return resultList;
    }

    public List<SupplierRIDelivery> executeRIDeliveryRating(SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType, 
            SupplierPerformanceRequestDTO request, SrSetup srSetup, SpRatingResult spSupplierRatingResult, 
            List<SrDelivery> srDeliveries, List<GVendorSites> supplierSites,
            List<String> childBusinessUnitList, List<String> businessUnitMBUList,
            Date startDateOfMonth, Date endDateOfMonth) throws Exception {
                
        List<SupplierRIDelivery> riDeliveries = calculateReceivingDelivery(
                calcType, request, srSetup, spSupplierRatingResult, 
                srDeliveries, childBusinessUnitList, businessUnitMBUList,
                startDateOfMonth, endDateOfMonth);

        return riDeliveries;
    }
    
    public void executeRISiteDeliveryRating (SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType,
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
                else if (isRIActivityDormant(calcType, request, srSetup, true, EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.RECEIVE)) {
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
