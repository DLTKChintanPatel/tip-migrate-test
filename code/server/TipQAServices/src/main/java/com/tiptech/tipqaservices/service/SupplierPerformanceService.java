/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.dao.GVendorSitesDAO;
import com.tiptech.tipqadatamodel.dao.SrDeliveryDAO;
import com.tiptech.tipqadatamodel.dao.SrSetupDAO;
import com.tiptech.tipqadatamodel.dao.SupplierPerformanceDAO;
import com.tiptech.tipqadatamodel.dao.SupplierRatingDAO;
import com.tiptech.tipqadatamodel.dao.SupplierPerformanceReceivingDAO;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.SpRIDelivery;
import com.tiptech.tipqadatamodel.domain.SpRatingResult;
import com.tiptech.tipqadatamodel.domain.SpSupplierSearch;
import com.tiptech.tipqadatamodel.domain.SrDelivery;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.domain.SrVendorRateActivity;
import com.tiptech.tipqadatamodel.domain.SrVendorRateExtn;
import com.tiptech.tipqadatamodel.domain.BaseVendorRate;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GVendorSites;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierRIDeliveryResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.concurrent.ConcurrentHashMap;
import java.util.function.Function;
import java.util.function.Predicate;
import java.util.stream.Collectors;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;

/**
 *
 * @author mob
 */
@Service(value = "SupplierPerformanceService")
@Scope("singleton")
public class SupplierPerformanceService {
    
    final static Logger logger = LogManager.getLogger(SupplierPerformanceService.class);

    @Autowired
    private BusinessUnitDAO businessUnitDao;

    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private SupplierPerformanceDAO supplierPerformanceDAO;

    @Autowired
    private SupplierPerformanceReceivingDAO supplierPerformanceReceivingDAO;
    
    @Autowired
    private SupplierPerformanceReceivingService supplierPerformanceReceivingService;
    
    @Autowired
    SrSetupDAO srSetupDao;
    
    @Autowired
    SupplierRatingDAO supplierRatingDAO;
        
    @Autowired
    SrDeliveryDAO srDeliveryDAO;

    @Autowired
    SrSetupDAO srSetupDAO;

    @Autowired
    GVendorDAO gVendorDAO;
    
    @Autowired
    GVendorSitesDAO gVendorSitesDAO;
    

    public static <T> Predicate<T> distinctByKey(Function<? super T, Object> keyExtractor) {
        Map<Object, Boolean> map = new ConcurrentHashMap<>();
        return t -> map.putIfAbsent(keyExtractor.apply(t), Boolean.TRUE) == null;
    }
    
    private List<SpSupplierSearch> getSupplierCollection(SupplierPerformanceRequestDTO request) {
        
        SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType = null;
        if (request.getRatingByPartNumber()) {
            calcType = SUPPLIER_PERFORMANCE_BY_CALC_TYPE.PART_NUMBER;
        }
        else if (request.getRatingByCommodityCode()) {
            calcType = SUPPLIER_PERFORMANCE_BY_CALC_TYPE.COMMODITY;
        }
        else {  //default
            calcType = SUPPLIER_PERFORMANCE_BY_CALC_TYPE.SUPPLIER;
        }
                
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        Date startDateOfMonth = DateUtils.getFirstDateOfMonth(Integer.parseInt(request.getRatingYear()), Integer.parseInt(request.getRatingMonth()));
        Date endDateOfMonth   = DateUtils.getLastDateOfMonth(Integer.parseInt(request.getRatingYear()), Integer.parseInt(request.getRatingMonth()));

        List<SpSupplierSearch> suppliers = new ArrayList();
        
        if (calcType.equals(SUPPLIER_PERFORMANCE_BY_CALC_TYPE.SUPPLIER)) {
            suppliers.addAll(supplierPerformanceDAO.getSuppliersForRating(request));
        }

        suppliers.addAll(supplierPerformanceReceivingDAO.getReceivingSuppliersForRating(
                request, calcType, startDateOfMonth, endDateOfMonth, businessUnitList));
        
        List<SpSupplierSearch> distinctSuppliers = suppliers.stream().filter(distinctByKey(s -> s.toString())).collect(Collectors.toList());
//        Map<SpSupplierSearch, String> m = new HashMap<>();
//        suppliers.stream().forEach((s) -> {
//            m.putIfAbsent(s, s.getSupplier());
//        });
//        receivingSuppliers.stream().forEach((s) -> {
//            m.putIfAbsent(s, s.getSupplier());
//        });
        
//      suppliers.stream().map(s->s.getSupplier()).distinct().collect(Collectors.toList());
//      suppliers.stream().distinct().sorted.collect(Collectors.toList());
//      Collections.sort(suppliers, (Object leftSupplier, Object rightSupplier) -> {
//          return (leftSupplier.toString().compareTo(rightSupplier.toString()));
//      });
        
        return distinctSuppliers;
    }
    
    public SupplierPerformanceResponseDTO calculateSupplierRating(SupplierPerformanceRequestDTO request) throws Exception {
        
        SupplierPerformanceResponseDTO spResponse = new SupplierPerformanceResponseDTO();
        //Note: We can send the rating result for only one vendor to the client
        SpRatingResult spRatingResult = new SpRatingResult();
        List<SupplierRIDeliveryResponseDTO> deliveries = null;

        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(request.getBusinessUnit());

        List<SrSetup> srSetupList = srSetupDAO.getActiveCategories(request.getBusinessUnit());

        List<SpSupplierSearch> suppliers = getSupplierCollection(request);
        
        if (!Objects.isNull(suppliers)) {
            for (SpSupplierSearch spSupplierSearch : suppliers) {
                GVendor gVendor = gVendorDAO.getGVendor(spSupplierSearch.getSupplier(), request.getBusinessUnit());
                //Filter to fetch the desired srSetup
                SrSetup srSetup = srSetupList.stream().filter(setup ->
                                        setup.getSrCategory().equals(gVendor.getSrCategory())
                                            && (setup.getBusinessUnit().equals(request.getBusinessUnit())))
                                       .findFirst()  //orElse(null)
                                       .get();

                SpRIDelivery riDeliveryRating = spRatingResult.getRiDelivery();

                BaseVendorRate baseVendorRate;
                SrVendorRateActivity srVendorRateActivity;
                SrVendorRateExtn srVendorRateExtn;

                //Getting only vendor rating rating, send site code null
                List<BaseVendorRate> srVendorRates = supplierRatingDAO.getSupplierRating(
                        spSupplierSearch.getCalcType(), request.getBusinessUnit(), spSupplierSearch);

                //If rating already exists, bypass recalculation and return back the exising results to the client
                if (!srVendorRates.isEmpty()) {
                    baseVendorRate = srVendorRates.get(0);
                    spRatingResult.setBaseVendorRate(baseVendorRate);
                    srVendorRateActivity = supplierRatingDAO.getSupplierRatingActivity(
                            baseVendorRate, spSupplierSearch);
                    spRatingResult.setSrVendorRateActivity(srVendorRateActivity);
                    
                    //srVendorRateExtn = supplierRatingDAO.getSupplierRatingExtn(srVendorRate.getSrVendorRatePk());
                    deliveries = supplierPerformanceReceivingService.getSupplierRIDeliveryRecords(request, srSetup);
                    for (SupplierRIDeliveryResponseDTO dto : deliveries) {
                        String siteCode = (request.getIncludeSiteLevelRating() ? dto.getSiteCode() : null);
                        SrDelivery delivery = srDeliveryDAO.getSrDelivery(dto.getReceiverNum(), dto.getSrReceiverId(), siteCode, dto.getBusinessUnit());
                        BeanUtils.copyProperties(delivery, dto);
                    }
                }
                else {
                    baseVendorRate = spRatingResult.getBaseVendorRate();
                    srVendorRateActivity = spRatingResult.getSrVendorRateActivity();
                    srVendorRateExtn = spRatingResult.getSrVendorRateExtn();
                    deliveries = supplierPerformanceReceivingService.calculateReceivingDelivery(
                            spSupplierSearch.getCalcType(), request, srSetup, riDeliveryRating);
                    populateVendorRate(spSupplierSearch, request, riDeliveryRating, baseVendorRate, srVendorRateActivity, srVendorRateExtn, srSetup);
                }
            }    
        }    

        spResponse.setSpRatingResult(spRatingResult);
        spResponse.setRiDeliveries(deliveries);
        return spResponse;
    }
    
    private void populateVendorRate(SpSupplierSearch spSupplierSearch, 
            SupplierPerformanceRequestDTO request, SpRIDelivery riDeliveryRating,
            BaseVendorRate baseVendorRate, SrVendorRateActivity srVendorRateActivity, 
            SrVendorRateExtn srVendorRateExtn, SrSetup srSetup) throws Exception {
        
        baseVendorRate.setVNumber(request.getSupplier());
        if (request.getIncludeSiteLevelRating() && !StringHelper.isNullorEmpty(request.getSiteCode())) {
            baseVendorRate.setSiteCode(request.getSiteCode());
        }
        baseVendorRate.setBusinessUnit(request.getBusinessUnit());
        baseVendorRate.setSrCategory(srSetup.getSrCategory());
        baseVendorRate.setSrCategoryRev(srSetup.getSrCategoryRev());
        //if (request.getRatingYear().equalsIgnoreCase("specific")) {
            baseVendorRate.setRYr(Long.parseLong(request.getRatingYear()));
            baseVendorRate.setRMnt(Long.parseLong(request.getRatingMonth()));
        //}
        
        baseVendorRate.setQtyTotal(riDeliveryRating.getDeliveryPieces().getQtyTotal());
        baseVendorRate.setQtyEarly(riDeliveryRating.getDeliveryPieces().getQtyEarly());
        baseVendorRate.setQtyLate(riDeliveryRating.getDeliveryPieces().getQtyLate());
        baseVendorRate.setQtyTotal(riDeliveryRating.getDeliveryLots().getQtyTotal());
        baseVendorRate.setQtyEarly(riDeliveryRating.getDeliveryLots().getQtyEarly());
        baseVendorRate.setQtyLate(riDeliveryRating.getDeliveryLots().getQtyLate());
        baseVendorRate.setPercentEarly(riDeliveryRating.getDeliveryPieces().getResultEarly());
        baseVendorRate.setPercentLate(riDeliveryRating.getDeliveryPieces().getResultLate());
        baseVendorRate.setRiDelivery(riDeliveryRating.getResult());
        baseVendorRate.setActivity(riDeliveryRating.getActivity());

        long rateFk = supplierPerformanceDAO.saveSrVendorRate(spSupplierSearch, baseVendorRate);

        srVendorRateActivity.setRateFk(rateFk);

        srVendorRateActivity.setRatingType(spSupplierSearch.getCalcType().toString().substring(0, 1));
        srVendorRateActivity.setVNumber(baseVendorRate.getVNumber());
        
        /** @TODO enable the site code if rating by site code */
        //srVendorRateActivity.setSiteCode(srVendorRate.getSiteCode());
        
        srVendorRateActivity.setPartNumber(spSupplierSearch.getPartNumber());
        srVendorRateActivity.setCommRef(spSupplierSearch.getCommodity());
        srVendorRateActivity.setRYr(baseVendorRate.getRYr());
        srVendorRateActivity.setRMnt(baseVendorRate.getRMnt());
        srVendorRateActivity.setBusinessUnit(baseVendorRate.getBusinessUnit());
        srVendorRateActivity.setRiActivity(riDeliveryRating.getActivity());
        
        supplierPerformanceDAO.saveSrVendorRateActivity(srVendorRateActivity);
        
        //logger.debug(assert(srVendorRate.getSrVendorRatePk() == n) : "Primary key mismatch in SR_VENDOR_RATE and SR_VENDOR_RATE_EXTN !");
        //hibernate always returns the actual pk minus one, so added 1 here...
        /** @TODO test pk+1 w/ MSSql */
        //srVendorRateExtn.setSrVendorRatePk(srVendorRate.getSrVendorRatePk()+1);

        /** @DONE Enable saving of SrVendorRateExtn once table is created  */
        //supplierPerformanceDAO.saveSrVendorRateExtn(srVendorRateExtn);
    }
}
