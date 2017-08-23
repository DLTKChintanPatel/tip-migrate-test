/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.GWorkDaysDAO;
import com.tiptech.tipqadatamodel.dao.SrDeliveryDAO;
import com.tiptech.tipqadatamodel.dao.SrSetupDAO;
import com.tiptech.tipqadatamodel.dao.SupplierPerformanceReceivingDAO;
import com.tiptech.tipqadatamodel.domain.BaseVendorRate;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GVendorSites;
import com.tiptech.tipqadatamodel.domain.SpDelivery;
import com.tiptech.tipqadatamodel.domain.SpRIDelivery;
import com.tiptech.tipqadatamodel.domain.SpRatingResult;
import com.tiptech.tipqadatamodel.domain.SpSupplierSearch;
import com.tiptech.tipqadatamodel.domain.SrDelScale;
import com.tiptech.tipqadatamodel.domain.SrDelivery;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.domain.SrVendorRateActivity;
import com.tiptech.tipqadatamodel.domain.SrVendorRateExtn;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierRIDeliveryResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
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
    private BusinessUnitDAO businessUnitDAO;
    
    @Autowired
    private SupplierPerformanceReceivingDAO supplierPerformanceReceivingDAO;
    
    @Autowired
    GWorkDaysDAO gWorkDaysDAO;
    
    @Autowired
    SrDeliveryDAO srDeliveryDAO;

    @Autowired
    SrSetupDAO srSetupDao;
    
    public List<SupplierRIDeliveryResponseDTO> getSupplierRIDeliveryRecords(SupplierPerformanceRequestDTO request, SrSetup srSetup) {
        
        //** @TODO Create similar to GetPBU_BusinessUnit_IN_Clause */
        //GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(request.getBusinessUnit());

        List<String> businessUnitList = businessUnitDAO.getChildBusinessUnits(request.getBusinessUnit());

        Date startDateOfMonth = DateUtils.getFirstDateOfMonth(Integer.parseInt(request.getRatingYear()), Integer.parseInt(request.getRatingMonth()));
        Date endDateOfMonth   = DateUtils.getLastDateOfMonth(Integer.parseInt(request.getRatingYear()), Integer.parseInt(request.getRatingMonth()));
        
        List<SupplierRIDeliveryResponseDTO> resultList = supplierPerformanceReceivingDAO.getSupplierRIDeliveryRecords(
             request, srSetup, startDateOfMonth, endDateOfMonth, businessUnitList);
        
        return resultList;
    }
    
    
    /**
     *
     * Set the days early or late; (+) is days late (-) is days early.
     * MUST be positive for days late and negative for days early. 
     */    
    private void getEarlyLateDays(SrDelivery delivery, SrSetup srSetup,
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
            List<SrDelivery> srDeliveryList, List<SupplierRIDeliveryResponseDTO> riDeliveryList) {
        
        SpDelivery deliveryPieces = riDeliveryRating.getDeliveryPieces();
        SpDelivery deliveryLots = riDeliveryRating.getDeliveryLots();

        //Pieces Qty Total = Sum of SrLotQty in resultList (List<SupplierRIDeliveryResponseDTO>)
        deliveryPieces.setQtyTotal(riDeliveryList.stream()
                                    .map(SupplierRIDeliveryResponseDTO::getSrLotQty)
                                    .reduce(BigDecimal.ZERO, BigDecimal::add));
        
        //Pieces Qty Early = Sum of qtyEarly in deliveryList (List<SrDelivery>)
        deliveryPieces.setQtyEarly(srDeliveryList.stream()
                                    .map(SrDelivery::getQtyEarly)
                                    .reduce(BigDecimal.ZERO, BigDecimal::add));

        //Pieces Qty Late = Sum of qtyLate in deliveryList (List<SrDelivery>)
        deliveryPieces.setQtyLate(srDeliveryList.stream()
                                    .map(SrDelivery::getQtyLate)
                                    .reduce(BigDecimal.ZERO, BigDecimal::add));

        deliveryPieces.calculateEarly();
        deliveryPieces.calculateLate();
        deliveryPieces.calculateOnTime();

        //Lots Qty Total = size of resultList (List<SupplierRIDeliveryResponseDTO>)
        deliveryLots.setQtyTotal(new BigDecimal(riDeliveryList.stream().count()));
        
        //Lots Qty Early = Sum of lotEarly in deliveryList (List<SrDelivery>)
        deliveryLots.setQtyEarly(srDeliveryList.stream()
                                    .map(SrDelivery::getLotEarly)
                                    .reduce(BigDecimal.ZERO, BigDecimal::add));
        
        //Lots Qty Late = Sum of lotLate in deliveryList (List<SrDelivery>)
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
        else {
            /** @TODO Do we need to calculate default rating based on prior period or dormancy etc? */
        }
        
    }

    private Boolean isRIActivityDormant(SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType, 
            SupplierPerformanceRequestDTO request, SpRIDelivery riDeliveryRating, 
            SrSetup srSetup, Boolean bySiteCode) {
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
        
        Date activityDateLimit = DateUtils.truncate
            (DateUtils.addOrSubtractMonths(DateUtils.getFirstDateOfMonth(startYear, 
                    startMonth), -1 * (int)targetInactiveMonths));
        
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
                bySiteCode);
        
        return result;
    }
    
    public List<SupplierRIDeliveryResponseDTO> calculateReceivingDelivery(SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType,
            SupplierPerformanceRequestDTO request, SrSetup srSetup, SpRIDelivery riDeliveryRating,
            List<SrDelivery> srDeliveries) throws Exception {

        SpDelivery deliveryPieces = riDeliveryRating.getDeliveryPieces();
        SpDelivery deliveryLots = riDeliveryRating.getDeliveryLots();

        List<SrDelScale> delScales = srSetupDao.getRecDeliveryScale(srSetup.getSrCategory(), request.getBusinessUnit());
                    
        List<SupplierRIDeliveryResponseDTO> resultList = getSupplierRIDeliveryRecords(request, srSetup);
        
        String prevReceiverNum = "";
        if (!Objects.isNull(resultList) && !resultList.isEmpty()) {

            for (SupplierRIDeliveryResponseDTO dto : resultList) {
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
                delivery.setSrCategory(srSetup.getSrCategory());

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

            logger.debug("PIECES>PERCENT_EARLY: " + deliveryPieces.getResultEarly());
            logger.debug("PIECES>PERCENT_LATE: " + deliveryPieces.getResultLate());
            logger.debug("PIECES>PERCENT_OnTime: " + deliveryPieces.getResultOnTime());
            logger.debug("LOTS>PERCENT_EARLY: " + deliveryLots.getResultEarly());
            logger.debug("LOTS>PERCENT_LATE: " + deliveryLots.getResultLate());
            logger.debug("LOTS>PERCENT_OnTime: " + deliveryLots.getResultOnTime());

            logger.debug("FinalRating>RI_DELIVERY: " + riDeliveryRating.getResult());
        }    

        if (resultList.size() > 0) {
            riDeliveryRating.setActivity("R");
        }
        else if (isRIActivityDormant(calcType, request, riDeliveryRating, srSetup, true)) {
            riDeliveryRating.setActivity("D");
        }
        else {
            riDeliveryRating.setActivity("N");
        }
            
        return resultList;
    }

    public List<SupplierRIDeliveryResponseDTO> executeRIDeliveryRating(SupplierPerformanceRequestDTO request, 
            SrSetup srSetup, SpSupplierSearch spSupplierSearch, SpRIDelivery riDeliveryRating, 
            List<SrDelivery> srDeliveries, List<GVendorSites> supplierSites) throws Exception {
                
        List<SupplierRIDeliveryResponseDTO> riDeliveries = calculateReceivingDelivery(
                spSupplierSearch.getCalcType(), request, srSetup, riDeliveryRating, srDeliveries);

        return riDeliveries;
    }
    
    public SpRatingResult executeRISiteDeliveryRating (
            SupplierPerformanceRequestDTO request, SrSetup srSetup, SpSupplierSearch spSupplierSearch, 
            List<SupplierRIDeliveryResponseDTO> riDeliveries, List<SrDelivery> srDeliveries, 
            String supplierSite) throws Exception {
        
            SpRatingResult spSiteRatingResult = new SpRatingResult();
            SpRIDelivery riSiteDeliveryRating = spSiteRatingResult.getRiDelivery();
            //Resuse the riDeliveries from the parent and filter for each supplier site
            List<SupplierRIDeliveryResponseDTO> riSiteDeliveries = riDeliveries.stream().filter(del ->
                                    del.getSiteCode().equals(supplierSite))
                                    .collect(Collectors.toList());
            if ((!isNull(riSiteDeliveries)) && (riSiteDeliveries.size() > 0)) {
                calculateRIDeliveryResult(srSetup, riSiteDeliveryRating, srDeliveries, riSiteDeliveries);

                if (riSiteDeliveries.size() > 0) {
                    riSiteDeliveryRating.setActivity("R");
                }
                else if (isRIActivityDormant(spSupplierSearch.getCalcType(), request, riSiteDeliveryRating, srSetup, false)) {
                    riSiteDeliveryRating.setActivity("D");
                }
                else {
                    riSiteDeliveryRating.setActivity("N");
                }
            }
        
        return spSiteRatingResult;
    }
    
}
