/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.dao.GVendorSitesDAO;
import com.tiptech.tipqadatamodel.dao.GWorkDaysDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceRatingDAO;
import com.tiptech.tipqadatamodel.dao.PoDeliveryDAO;
import com.tiptech.tipqadatamodel.dao.SrDeliveryDAO;
import com.tiptech.tipqadatamodel.dao.SrSetupDAO;
import com.tiptech.tipqadatamodel.dao.SupplierCommodityDAO;
import com.tiptech.tipqadatamodel.dao.SupplierPerformanceCaDAO;
import com.tiptech.tipqadatamodel.dao.SupplierPerformanceDAO;
import com.tiptech.tipqadatamodel.dao.SupplierPerformanceQualitativeDAO;
import com.tiptech.tipqadatamodel.dao.SupplierPerformancePoDAO;
import com.tiptech.tipqadatamodel.dao.SupplierPerformanceReceivingDAO;
import com.tiptech.tipqadatamodel.domain.BaseDelivery;
import com.tiptech.tipqadatamodel.domain.SupplierRIQuality;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.SpRIDelivery;
import com.tiptech.tipqadatamodel.domain.SpRatingResult;
import com.tiptech.tipqadatamodel.domain.SpSupplierSearch;
import com.tiptech.tipqadatamodel.domain.SrDelivery;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.domain.SrVendorRateActivity;
import com.tiptech.tipqadatamodel.domain.SrVendorRateQm;
import com.tiptech.tipqadatamodel.domain.BaseVendorRate;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GCommCode;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GVendorSites;
import com.tiptech.tipqadatamodel.domain.SpBlendMonthSummary;
import com.tiptech.tipqadatamodel.domain.SpCaRate;
import com.tiptech.tipqadatamodel.domain.SpNcRate;
import com.tiptech.tipqadatamodel.domain.SpQualitative;
import com.tiptech.tipqadatamodel.domain.SpPoDelivery;
import com.tiptech.tipqadatamodel.domain.SpRIQuality;
import com.tiptech.tipqadatamodel.domain.SpSettings;
import com.tiptech.tipqadatamodel.domain.SrVendorRateQic;
import com.tiptech.tipqadatamodel.domain.SrBaseScale;
import com.tiptech.tipqadatamodel.domain.SupplierCaTransaction;
import com.tiptech.tipqadatamodel.domain.SupplierNCLineRecords;
import com.tiptech.tipqadatamodel.domain.SupplierPODelivery;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceResponseDTO;
import com.tiptech.tipqadatamodel.domain.SupplierRIDelivery;
import com.tiptech.tipqadatamodel.domain.SupplierRating;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierNameRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierNameResponseDTO;
import com.tiptech.tipqadatamodel.dto.ValidatePNReqestDTO;
import com.tiptech.tipqadatamodel.dto.ValidateCommodityRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import static java.util.Objects.isNull;
import java.util.concurrent.ConcurrentHashMap;
import java.util.function.Function;
import java.util.function.Predicate;
import java.util.stream.Collectors;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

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
    private SupplierPerformancePoDAO supplierPerformancePoDAO;
    
    @Autowired
    private SupplierPerformanceReceivingService supplierPerformanceReceivingService;
    
    @Autowired
    private SupplierPerformanceRIQualityService supplierPerformanceRIQualityService;

    @Autowired
    private SupplierPerformancePoService supplierPerformancePoService;
    
    @Autowired
    private SupplierPerformanceCaService supplierPerformanceCaService;

    @Autowired
    private SupplierPerformanceCaDAO supplierPerformanceCaDAO;
    
    @Autowired
    private SupplierPerformanceNonconformanceService supplierPerformanceNonconformanceService;
    
    @Autowired
    private NonconformanceRatingDAO nonconformanceRatingDAO;
    
    @Autowired
    private SupplierPerformanceQicService supplierPerformanceQicService;
    
    @Autowired
    private SupplierPerformanceQualitativeDAO supplierPerformanceQualitativeDAO;
    
    @Autowired
    private SupplierPerformanceBlendService supplierPerformanceBlendService;
    
    @Autowired
    SrSetupDAO srSetupDao;
    
    @Autowired
    SrDeliveryDAO srDeliveryDAO;

    @Autowired
    PoDeliveryDAO poDeliveryDAO;

    @Autowired
    SrSetupDAO srSetupDAO;

    @Autowired
    GVendorDAO gVendorDAO;
    
    @Autowired
    GVendorSitesDAO gVendorSitesDAO;
    
    @Autowired
    GWorkDaysDAO gWorkDaysDAO;
    
    @Autowired
    ItemDAO itemDAO;

    @Autowired
    SupplierCommodityDAO supplierCommodityDAO;

        
    private List<SpSupplierSearch> getSupplierCollection(SupplierPerformanceRequestDTO request,
            List<String> businessUnitMBUList, Date startDateOfMonth, Date endDateOfMonth) {
        
        SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType;
        if (request.getRatingByPartNumber()) {
            calcType = SUPPLIER_PERFORMANCE_BY_CALC_TYPE.PART_NUMBER;
        }
        else if (request.getRatingByCommodityCode()) {
            calcType = SUPPLIER_PERFORMANCE_BY_CALC_TYPE.COMMODITY;
        }
        else {  /* default */
            calcType = SUPPLIER_PERFORMANCE_BY_CALC_TYPE.SUPPLIER;
        }
                
        List<SpSupplierSearch> suppliers = new ArrayList();
        
        if (SUPPLIER_PERFORMANCE_BY_CALC_TYPE.SUPPLIER.equals(calcType)) {
            suppliers.addAll(supplierPerformanceDAO.getSuppliersForRating(request));
        }

        suppliers.addAll(supplierPerformanceReceivingDAO.getReceivingSuppliersForRating(
                request, calcType, startDateOfMonth, endDateOfMonth, businessUnitMBUList));
        
        suppliers.addAll(supplierPerformancePoDAO.getPoSuppliersForRating(
                request, calcType, startDateOfMonth, endDateOfMonth, businessUnitMBUList));
        
        suppliers.addAll(supplierPerformanceCaDAO.getCaSuppliersForRating(
                request, calcType, startDateOfMonth, endDateOfMonth, businessUnitMBUList));
        
        suppliers.addAll(nonconformanceRatingDAO.getSuppliersForNcRating(
                request, calcType, startDateOfMonth, endDateOfMonth, businessUnitMBUList));
        
        //suppliers.addAll(supplierPerformanceQualitativeDAO.getSuppliersForQualitativeRating(
        //        request, calcType, businessUnitMBUList));
        
        List<SpSupplierSearch> distinctSuppliers = suppliers.stream().filter(distinctByKey(s -> s.toString())).collect(Collectors.toList());

        return distinctSuppliers;
    }
    
    private List<SpSupplierSearch> getQualitativeCollection(SupplierPerformanceRequestDTO request,
            List<String> businessUnitMBUList) {
        
        List<SpSupplierSearch> suppliers = new ArrayList();
        
        SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType;
        
        if (request.getRatingByPartNumber()) {
            calcType = SUPPLIER_PERFORMANCE_BY_CALC_TYPE.PART_NUMBER;
        }
        else if (request.getRatingByCommodityCode()) {
            calcType = SUPPLIER_PERFORMANCE_BY_CALC_TYPE.COMMODITY;
        }
        else {  /* default */
            calcType = SUPPLIER_PERFORMANCE_BY_CALC_TYPE.SUPPLIER;
        }
        
        suppliers.addAll(supplierPerformanceQualitativeDAO.getSuppliersForQualitativeRating(
                request, calcType, businessUnitMBUList));
        
        List<SpSupplierSearch> distinctSuppliers = suppliers.stream().filter(distinctByKey(s -> s.toString())).collect(Collectors.toList());

        return distinctSuppliers;
    }
    
    private static <T> Predicate<T> distinctByKey(Function<? super T, Object> keyExtractor) {
        Map<Object, Boolean> map = new ConcurrentHashMap<>();
        return t -> map.putIfAbsent(keyExtractor.apply(t), Boolean.TRUE) == null;
    }
    
    public SupplierPerformanceResponseDTO calculateSupplierRating(SupplierPerformanceRequestDTO request) throws Exception {
        
        SupplierPerformanceResponseDTO spResponse = new SupplierPerformanceResponseDTO();
        /* Note: We can send the rating result for only one vendor to the UI */
        SpRatingResult spSupplierRatingResult = new SpRatingResult();
        List<SupplierRIDelivery> riDeliveries = null;
        List<SupplierRIQuality> riQualities = null;
        List<SupplierPODelivery> poDeliveries = null;
        List<SupplierCaTransaction> caTransactions = null;
        List<SupplierNCLineRecords> nonconformances = null;
        List<SrVendorRateQic> qualitativeRecords = null;
        List<SupplierRating> blendRates = null;

        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(request.getBusinessUnit());

        /* If businessUnit is standalone or Local Business Unit, it returns back the same businessUnit 
           If businessUnit is MBU, it returns all the childrens of the MBU and not the MBU */
        List<String> childBusinessUnitList = businessUnitDao.getChildBusinessUnits(request.getBusinessUnit());
        
        /* If current BU is MBU then return MBU. If current BU is CBU then return CBU and its MBU */
        List<String> businessUnitMBUList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());

        List<SrSetup> srSetupList = srSetupDAO.getActiveCategories(request.getBusinessUnit());

        Date startDateOfMonth = DateUtils.getFirstDateOfMonth(Integer.parseInt(request.getRatingYear()), Integer.parseInt(request.getRatingMonth()));
        Date endDateOfMonth   = DateUtils.getLastDateOfMonth(Integer.parseInt(request.getRatingYear()), Integer.parseInt(request.getRatingMonth()));
        
        List<SpSupplierSearch> suppliers = getSupplierCollection(request, businessUnitMBUList, startDateOfMonth, endDateOfMonth);
        //List<SpSupplierSearch> qualitatives = getQualitativeCollection(request, businessUnitMBUList);
        //GVendor gVendor = null;
        if (!Objects.isNull(suppliers)) {
            Boolean firstResultPopulated = false; 
            
            for (SpSupplierSearch spSupplierSearch : suppliers) {
                try {
                    GVendor gVendor = null;
                    int i = 0;
                    for (i = 0;i< businessUnitMBUList.size(); i++){
                        gVendor = gVendorDAO.getGVendor(spSupplierSearch.getSupplier(), businessUnitMBUList.get(i) );
                        if (Objects.isNull(gVendor))
                            continue;
                        else
                            break;
                    }
                    
                    if (Objects.isNull(gVendor))
                        throw new Exception("BAD DATA for Supplier " + spSupplierSearch.getSupplier());
                    logger.debug(String.format("Supplier: %s; SR Category: %s", spSupplierSearch.getSupplier(), gVendor.getSrCategory()));
                    GVendor localGV = gVendor;
                /* Filter to fetch the desired srSetup */
                SrSetup srSetup = srSetupList.stream().filter(setup ->
                                        setup.getSrCategory().equals(localGV.getSrCategory())
                                            && (setup.getBusinessUnit().equals(request.getBusinessUnit()))
                                            && ("A".equals(setup.getRStatus())))
                                       .findFirst()
                                       .orElse(null);
                if (isNull(srSetup)) {
                    logger.debug(String.format("SR Category: %s not found in SR_SETUP for Supplier: %s",
                            gVendor.getSrCategory(), spSupplierSearch.getSupplier()));
                    continue;
                }


                /* Get only vendor rating to check for existence, don't pass-in site code */
                BaseVendorRate baseVendorRate = supplierPerformanceDAO.getSupplierRating(spSupplierSearch,
                        request.getRatingMonth(), request.getRatingYear(), request.getBusinessUnit(), null);
                
                List<SrDelivery> srDeliveries = new ArrayList<>();
                
                spSupplierSearch.setDebugMode(request.getDebugMode());
                spSupplierSearch.setRatingExists(!isNull(baseVendorRate));
                if (!spSupplierSearch.isRatingExists() || request.getDebugMode()) {
                    List<GVendorSites> supplierSites = null;
                    if ("T".equals(gBusinessUnit.getActivateSupplierBySiteCode())) {
                        supplierSites = gVendorSitesDAO.getVendorSites(spSupplierSearch.getSupplier(), request.getBusinessUnit());
                    }
                    
//                    executeRatingModules(spSupplierSearch, request, srSetup, 
//                            spSupplierRatingResult, childBusinessUnitList, businessUnitMBUList,
//                            startDateOfMonth, endDateOfMonth, firstResultPopulated, spResponse);
//                    firstResultPopulated = true;

                    riDeliveries = supplierPerformanceReceivingService.executeRIDeliveryRating(
                            spSupplierSearch, request, srSetup, spSupplierRatingResult, 
                            srDeliveries, childBusinessUnitList, businessUnitMBUList,
                            startDateOfMonth, endDateOfMonth);
                    spResponse.setRiDeliveries(riDeliveries);
                    
                    riQualities = supplierPerformanceRIQualityService.executeRIQualityRating(
                            spSupplierSearch, srSetup, spSupplierRatingResult, 
                            childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth);
                    spResponse.setRiQualities(riQualities);

                    poDeliveries = supplierPerformancePoService.executePoDeliveryRating(
                            spSupplierSearch, request, srSetup, spSupplierRatingResult, 
                            childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth);
                    spResponse.setPoDeliveries(poDeliveries);
                    
                    caTransactions = supplierPerformanceCaService.executeCaRating(
                            spSupplierSearch, srSetup, spSupplierRatingResult, 
                            childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth);
                    spResponse.setCaTransactions(caTransactions);
                    
                    nonconformances = supplierPerformanceNonconformanceService.executeNcRating(
                            spSupplierSearch, srSetup, spSupplierRatingResult, 
                            childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth);
                    spResponse.setNcLineRecords(nonconformances);
                    
                    if ( spSupplierSearch.getPartNumber() == null){
                        qualitativeRecords = supplierPerformanceQicService.executeQicRating(spSupplierSearch, 
                            request, spSupplierRatingResult);
                        spResponse.setSupplierQualitativeRecords(qualitativeRecords);
                    }
                    
                    carryOverPriorMonthRating(spSupplierSearch, request, spSupplierRatingResult, null);
                    
                    blendRates = supplierPerformanceBlendService.executeBlendRating(spSupplierSearch, 
                            request, srSetup, spSupplierRatingResult, false, "");
                    spResponse.setBlendRates(blendRates);

                    
                    if (spSupplierSearch.getPartNumber() != null){
                        saveVendorRating(spSupplierSearch, request, spSupplierRatingResult, srSetup, null);
                    } else if (!spSupplierSearch.isRatingExists() && !isNull(qualitativeRecords) 
                            && !isNull(spSupplierRatingResult.getBaseVendorRate())
                            && !StringHelper.isNullorEmpty(spSupplierRatingResult.getBaseVendorRate().getVNumber())) {
                        saveVendorRateQic(qualitativeRecords);                        
                    }
                    
                    if (!isNull(supplierSites) && !supplierSites.isEmpty()) {
                        for (GVendorSites supplierSite : supplierSites) {
                            if (!supplierSite.getSiteCode().equals(gBusinessUnit.getDefaultSiteCode())) {
                                SpRatingResult spSiteRatingResult = new SpRatingResult();
                                
                                supplierPerformanceReceivingService.executeRISiteDeliveryRating(
                                            spSupplierSearch, request, srSetup, 
                                            riDeliveries, srDeliveries, supplierSite.getSiteCode(), spSiteRatingResult);
                                
                                supplierPerformanceRIQualityService.executeRISiteQualityRating(
                                            spSupplierSearch.getCalcType(), request, srSetup, 
                                            riQualities, supplierSite.getSiteCode(), spSiteRatingResult);
                                
                                supplierPerformancePoService.executePoSiteDeliveryRating(
                                            spSupplierSearch, request, srSetup, 
                                            poDeliveries, supplierSite.getSiteCode(), spSiteRatingResult);
                                
                                supplierPerformanceCaService.executeCaSiteRating(srSetup, caTransactions, 
                                            supplierSite.getSiteCode(), spSiteRatingResult);
                                
                                supplierPerformanceNonconformanceService.executeNcSiteRating(srSetup, 
                                            nonconformances, supplierSite.getSiteCode(), spSiteRatingResult);
                                
                                supplierPerformanceQicService.executeQicSiteRating(spSupplierSearch, 
                                            request, qualitativeRecords, supplierSite.getSiteCode(), spSiteRatingResult);
                                
                                carryOverPriorMonthRating(spSupplierSearch, request, spSupplierRatingResult, supplierSite.getSiteCode());
                                
                                supplierPerformanceBlendService.executeBlendRating(spSupplierSearch, 
                                        request, srSetup, spSupplierRatingResult, true, supplierSite.getSiteCode());
                                
                                if (spSupplierSearch.getPartNumber() != null) {
                                    saveVendorRating(spSupplierSearch, request, spSiteRatingResult, srSetup, supplierSite.getSiteCode());
                                }
                            }    
                        }
                    }    
                }
                else {  /* If rating already exists, bypass recalculation and return back the existing results to the client 
                           We don't need to do this in cron */
                    if (EnumTypes.SUPPLIER_PERFORMANCE_BY_PROCESS_TYPE.UI.equals(request.getProcessType()) && !firstResultPopulated) {
                        spSupplierRatingResult.setBaseVendorRate(baseVendorRate);

                        SrVendorRateActivity srVendorRateActivity = supplierPerformanceDAO.getSupplierRatingActivity(baseVendorRate, spSupplierSearch);
                        spSupplierRatingResult.setSrVendorRateActivity(srVendorRateActivity);

                        SrVendorRateQm srVendorRateQm = supplierPerformanceDAO.getSupplierRatingQm(baseVendorRate, spSupplierSearch);
                        spSupplierRatingResult.setSrVendorRateQm(srVendorRateQm);

//                        executeRatingModules(spSupplierSearch, request, srSetup, 
//                                spSupplierRatingResult, childBusinessUnitList, businessUnitMBUList,
//                                startDateOfMonth, endDateOfMonth, firstResultPopulated, spResponse);
//                        firstResultPopulated = true;
                    
                        riDeliveries = supplierPerformanceReceivingService.executeRIDeliveryRating(
                                spSupplierSearch, request, srSetup, spSupplierRatingResult, 
                                srDeliveries, childBusinessUnitList, businessUnitMBUList,
                                startDateOfMonth, endDateOfMonth);

                        riQualities = supplierPerformanceRIQualityService.executeRIQualityRating(
                                spSupplierSearch, srSetup, spSupplierRatingResult, 
                                childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth);

                        poDeliveries = supplierPerformancePoService.executePoDeliveryRating(
                                spSupplierSearch, request, srSetup, spSupplierRatingResult, 
                                childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth);
                    
                        caTransactions = supplierPerformanceCaService.executeCaRating(
                                spSupplierSearch, srSetup, spSupplierRatingResult, 
                                childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth);

                        nonconformances = supplierPerformanceNonconformanceService.executeNcRating(
                                spSupplierSearch, srSetup, spSupplierRatingResult, 
                                childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth);

                        qualitativeRecords = supplierPerformanceQicService.executeQicRating(spSupplierSearch, 
                                request, spSupplierRatingResult);

                        carryOverPriorMonthRating(spSupplierSearch, request, spSupplierRatingResult, null);
                        
                        blendRates = supplierPerformanceBlendService.executeBlendRating(spSupplierSearch, 
                                request, srSetup, spSupplierRatingResult, false, "");
                        
                    }
                }

                /* Return only the first rating result (Only Vendor level, no Site level) back to the client */
                if (EnumTypes.SUPPLIER_PERFORMANCE_BY_PROCESS_TYPE.UI.equals(request.getProcessType())
                        && !firstResultPopulated 
                        && !isNull(spSupplierRatingResult) 
                        && !isNull(spSupplierRatingResult.getBaseVendorRate())
                        && !StringHelper.isNullorEmpty(spSupplierRatingResult.getBaseVendorRate().getVNumber())) {
                    spResponse.setSpRatingResult(spSupplierRatingResult);
                    populateSupplierPerformanceSettings(spSupplierRatingResult, srSetup);
                    spResponse.setRiDeliveries(riDeliveries);
                    spResponse.setRiQualities(riQualities);
                    spResponse.setPoDeliveries(poDeliveries);
                    spResponse.setCaTransactions(caTransactions);
                    spResponse.setNcLineRecords(nonconformances);
                    spResponse.setSupplierQualitativeRecords(qualitativeRecords);
                    spResponse.setBlendRates(blendRates);
                    firstResultPopulated = true;
                }
            } catch ( Exception ex) {
                logger.error(String.format("FAILED PROCESSING for Supplier " +  spSupplierSearch.getSupplier() + " BU " + request.getBusinessUnit() + " CC " + spSupplierSearch.getCommodity() + " SC " + request.getSiteCode()));
            }
      }    
    }
    return spResponse;
}

    private void carryOverPriorMonthRating(SpSupplierSearch spSupplierSearch,
            SupplierPerformanceRequestDTO request, SpRatingResult spRatingResult, String siteCode) {
        
        /* If there are No Activities in current month period, then carry over prior month's rating */
        if ((spRatingResult.getRiDelivery().getActivity().equals(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE))
                || (spRatingResult.getRiQuality().getActivity().equals(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE))
                || (spRatingResult.getPoDelivery().getActivity().equals(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE))
                || (spRatingResult.getNcRate().getActivity().equals(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE))) {

            int currMonth = Integer.parseInt(request.getRatingMonth());
            int currYear = Integer.parseInt(request.getRatingYear());

            Date priorDate = DateUtils.truncate(DateUtils.addOrSubtractMonths(
                    DateUtils.getFirstDateOfMonth(currYear, currMonth), -1));

            String priorMonth = Integer.toString(DateUtils.getMonthFromDate(priorDate));
            String adjacentYear = Integer.toString(DateUtils.getYearFromDate(priorDate));

            BaseVendorRate priorBaseVendorRate = supplierPerformanceDAO.getSupplierRating(
                spSupplierSearch, priorMonth, adjacentYear, request.getBusinessUnit(), siteCode);
            
            if (!isNull(priorBaseVendorRate)) {
                /* Prior month's RI Delivery Rating */
                if (spRatingResult.getRiDelivery().getActivity().equals(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE)) {
                    spRatingResult.setRiDelivery(supplierPerformanceReceivingService.getPriorMonthDeliveryRating(priorBaseVendorRate));
                }
                
                if ((spRatingResult.getRiQuality().getActivity().equals(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE)) 
                        || (spRatingResult.getPoDelivery().getActivity().equals(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE))
                        || (spRatingResult.getNcRate().getActivity().equals(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE))) {

                    SrVendorRateQm priorSrVendorRateQm = supplierPerformanceDAO.getSupplierRatingQm(priorBaseVendorRate, spSupplierSearch);

                    /* Prior month's RI Quality Rating */
                    if (spRatingResult.getRiQuality().getActivity().equals(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE)) {
                        spRatingResult.setRiQuality(supplierPerformanceRIQualityService.getPriorMonthQualityRating(
                                priorBaseVendorRate, priorSrVendorRateQm));
                    }
    
                    /* Prior month's PO Delivery Rating */
                    if (!isNull(priorSrVendorRateQm)) {
                        if (spRatingResult.getPoDelivery().getActivity().equals(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE)) {
                            spRatingResult.setPoDelivery(supplierPerformancePoService.getPriorMonthDeliveryRating(priorSrVendorRateQm));
                        }
                    }
                    
                    /* Prior month's NC Rating */
                    if (!isNull(priorSrVendorRateQm)) {
                        if (spRatingResult.getNcRate().getActivity().equals(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE)) {
                            spRatingResult.setNcRate(supplierPerformanceNonconformanceService.getPriorMonthNcRating(priorSrVendorRateQm));
                        }
                    }
                }
            }
        }
    }
    
    private void saveVendorRating(SpSupplierSearch spSupplierSearch, 
            SupplierPerformanceRequestDTO request, SpRatingResult spRatingResult,
            SrSetup srSetup, String siteCode) throws Exception {

        //carryOverPriorMonthRating(spSupplierSearch, request, spRatingResult, siteCode);
        
        populateBaseVendorRate(spSupplierSearch, request, spRatingResult, srSetup, siteCode);
        popualateVendorRateActivity(spSupplierSearch, spRatingResult, siteCode);
        populateVendorRateQm(spSupplierSearch, spRatingResult, siteCode);
        
        supplierPerformanceDAO.saveVendorRating(spSupplierSearch, spRatingResult);
    }
    
    private void populateBaseVendorRate(SpSupplierSearch spSupplierSearch, 
            SupplierPerformanceRequestDTO request, SpRatingResult spRatingResult,
            SrSetup srSetup, String siteCode) throws Exception {
        
        BaseVendorRate baseVendorRate = spRatingResult.getBaseVendorRate();
        
        if (!isNull(baseVendorRate)) {
            SpRIDelivery riDeliveryRating = spRatingResult.getRiDelivery();
            SpRIQuality riQualityRating = spRatingResult.getRiQuality();
            SpCaRate caRating = spRatingResult.getCaRate();
            SpBlendMonthSummary blendMonth1Summary = spRatingResult.getBlendMonth1Summary();
            SpBlendMonthSummary blendMonth3Summary = spRatingResult.getBlendMonth3Summary();
            SpBlendMonthSummary blendMonth6Summary = spRatingResult.getBlendMonth6Summary();
            SpBlendMonthSummary blendMonth12Summary = spRatingResult.getBlendMonth12Summary();

            baseVendorRate.setVNumber(spSupplierSearch.getSupplier());
            if (!StringHelper.isNullorEmpty(siteCode)) {
                baseVendorRate.setSiteCode(siteCode);
            }
            baseVendorRate.setBusinessUnit(request.getBusinessUnit());
            baseVendorRate.setSrCategory(srSetup.getSrCategory());
            baseVendorRate.setSrCategoryRev(srSetup.getSrCategoryRev());
            //if (request.getRatingYear().equalsIgnoreCase("specific")) {
                baseVendorRate.setRYr(Long.parseLong(request.getRatingYear()));
                baseVendorRate.setRMnt(Long.parseLong(request.getRatingMonth()));
            //}

            //RI Delivery info
            if (!isNull(riDeliveryRating)) {
                baseVendorRate.setQtyTotal(riDeliveryRating.getDeliveryPieces().getQtyTotal());
                baseVendorRate.setQtyEarly(riDeliveryRating.getDeliveryPieces().getQtyEarly());
                baseVendorRate.setQtyLate(riDeliveryRating.getDeliveryPieces().getQtyLate());
                baseVendorRate.setLotTotal(riDeliveryRating.getDeliveryLots().getQtyTotal());
                baseVendorRate.setLotEarly(riDeliveryRating.getDeliveryLots().getQtyEarly());
                baseVendorRate.setLotLate(riDeliveryRating.getDeliveryLots().getQtyLate());
                baseVendorRate.setPercentEarly(riDeliveryRating.getDeliveryPieces().getResultEarly());
                baseVendorRate.setPercentLate(riDeliveryRating.getDeliveryPieces().getResultLate());
                /* Note: DeliveryLots.ResultEarly and DeliveryLots.ResultLate are not stored in the db */
                baseVendorRate.setRiDelivery(riDeliveryRating.getResult());
            }

            /* RI Quality info */
            if (!isNull(riQualityRating)) {
                baseVendorRate.setQtyAcc(riQualityRating.getQualityPieces().getQtyAccepted());
                baseVendorRate.setQtyRej(riQualityRating.getQualityPieces().getQtyRejected());
                baseVendorRate.setQtyPercentAcc(riQualityRating.getQualityPieces().getResult());
                baseVendorRate.setLotAcc(riQualityRating.getQualityLots().getQtyAccepted());
                baseVendorRate.setLotRej(riQualityRating.getQualityLots().getQtyRejected());
                baseVendorRate.setLotPercentAcc(riQualityRating.getQualityLots().getResult());
                baseVendorRate.setRiQuality(riQualityRating.getResult());
            }
            
            /* CA Rate Info */
            if (!isNull(caRating)) {
                baseVendorRate.setCaLateAction(caRating.getDemerit().getLateAction());
                spRatingResult.getSrVendorRateQm().setCaTaskPlanLateAction(caRating.getDemerit().getTaskPlanLateAction());
                baseVendorRate.setCaLateResponse(caRating.getDemerit().getLateResponse());
                baseVendorRate.setCaTotal(caRating.getDemerit().getQtyTotal());
                baseVendorRate.setCaPenalty(caRating.getDemerit().getResult());
                baseVendorRate.setCaRate(caRating.getResult());
            }
            
            /* Blended Rate info */
            if (!isNull(blendMonth1Summary)) {
                // 1 month */
                baseVendorRate.setQOverall(blendMonth1Summary.getQualitySummary());
                baseVendorRate.setOverall(blendMonth1Summary.getOverallSummary());  
            }
            if (!isNull(blendMonth3Summary)) {
                baseVendorRate.setQ3Month(blendMonth3Summary.getQualitySummary());
                baseVendorRate.setO3Month(blendMonth3Summary.getQualitySummary());
            }
            if (!isNull(blendMonth6Summary)) {
                baseVendorRate.setQ6Month(blendMonth6Summary.getQualitySummary());
                baseVendorRate.setO6Month(blendMonth6Summary.getQualitySummary());
            }
            if (!isNull(blendMonth12Summary)) {
                baseVendorRate.setQ12Month(blendMonth12Summary.getQualitySummary());
                baseVendorRate.setO12Month(blendMonth12Summary.getQualitySummary());
            }
            
            /* Old Activity: not needed anymore */
            //baseVendorRate.setActivity(riDeliveryRating.getActivity().getValue());
        }    

    }
    
    private void popualateVendorRateActivity(SpSupplierSearch spSupplierSearch, 
            SpRatingResult spRatingResult, String siteCode) throws Exception {
        
        SpRIDelivery riDeliveryRating = spRatingResult.getRiDelivery();
        SpPoDelivery poDeliveryRating = spRatingResult.getPoDelivery();
        SpRIQuality riQualityRating = spRatingResult.getRiQuality();
        SpNcRate ncRating = spRatingResult.getNcRate();

        BaseVendorRate baseVendorRate = spRatingResult.getBaseVendorRate();
        SrVendorRateActivity srVendorRateActivity = spRatingResult.getSrVendorRateActivity();

        if (!isNull(baseVendorRate) && !isNull(srVendorRateActivity)) {
            srVendorRateActivity.setRatingType(spSupplierSearch.getCalcType().toString().substring(0, 1));
            srVendorRateActivity.setVNumber(baseVendorRate.getVNumber());
            if (!StringHelper.isNullorEmpty(siteCode)) {
                srVendorRateActivity.setSiteCode(siteCode);
            }
            srVendorRateActivity.setPartNumber(spSupplierSearch.getPartNumber());
            srVendorRateActivity.setCommRef(spSupplierSearch.getCommodity());
            srVendorRateActivity.setRYr(baseVendorRate.getRYr());
            srVendorRateActivity.setRMnt(baseVendorRate.getRMnt());
            srVendorRateActivity.setBusinessUnit(baseVendorRate.getBusinessUnit());

            if (!isNull(riDeliveryRating)) {
                srVendorRateActivity.setRiActivity(riDeliveryRating.getActivity().getValue());
        
                /* RI Delivery Activity takes precedence over Quality */
                if (!isNull(riQualityRating)) {
                    if (riDeliveryRating.getActivity().equals(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE)) {
                        srVendorRateActivity.setRiActivity(riQualityRating.getActivity().getValue());
                    }
                }
            }
            
            if (!isNull(poDeliveryRating)) {
                srVendorRateActivity.setPoActivity(poDeliveryRating.getActivity().getValue());
            }
            
            if (!isNull(ncRating)) {
                srVendorRateActivity.setNcActivity(ncRating.getActivity().getValue());
            }
            
        }
    }
    
    private void populateVendorRateQm(SpSupplierSearch spSupplierSearch, 
            SpRatingResult spRatingResult, String siteCode) throws Exception {
        
        SpRIQuality riQualityRating = spRatingResult.getRiQuality();
        SpPoDelivery poDeliveryRating = spRatingResult.getPoDelivery();
        SpNcRate ncRating = spRatingResult.getNcRate();
        SpQualitative qualitativeRating = spRatingResult.getQualitativeRate();

        BaseVendorRate baseVendorRate = spRatingResult.getBaseVendorRate();
        SrVendorRateQm srVendorRateQm = spRatingResult.getSrVendorRateQm();
        SpBlendMonthSummary blendMonth1Summary = spRatingResult.getBlendMonth1Summary();
        SpBlendMonthSummary blendMonth3Summary = spRatingResult.getBlendMonth3Summary();
        SpBlendMonthSummary blendMonth6Summary = spRatingResult.getBlendMonth6Summary();
        SpBlendMonthSummary blendMonth12Summary = spRatingResult.getBlendMonth12Summary();

        if (!isNull(baseVendorRate) && !isNull(srVendorRateQm)) {
            srVendorRateQm.setRatingType(spSupplierSearch.getCalcType().getValue());
            srVendorRateQm.setVNumber(baseVendorRate.getVNumber());
            if (!StringHelper.isNullorEmpty(siteCode)) {
                srVendorRateQm.setSiteCode(siteCode);
            }
            srVendorRateQm.setPartNumber(spSupplierSearch.getPartNumber());
            srVendorRateQm.setCommRef(spSupplierSearch.getCommodity());
            srVendorRateQm.setRYr(baseVendorRate.getRYr());
            srVendorRateQm.setRMnt(baseVendorRate.getRMnt());
            srVendorRateQm.setBusinessUnit(baseVendorRate.getBusinessUnit());
            
            /* DPMO rating info */
            srVendorRateQm.setYieldPercent(riQualityRating.getYieldPercent());
            srVendorRateQm.setDpmo(riQualityRating.getDpmo());
            srVendorRateQm.setTotalDefectQty(riQualityRating.getTotalDefects());
            srVendorRateQm.setTotalOpportunityCount(riQualityRating.getTotalOpportunityCount());
            srVendorRateQm.setTotalReceivingQty(riQualityRating.getTotalQty());

            /* PO Delivery info */
            if (!isNull(poDeliveryRating)) {
                srVendorRateQm.setPoQtyReceived(poDeliveryRating.getDeliveryPieces().getQtyTotal());
                srVendorRateQm.setPoQtyOrdered(poDeliveryRating.getDeliveryPieces().getQtyOrdered());
                srVendorRateQm.setPoQtyOutstanding(poDeliveryRating.getDeliveryPieces().getQtyOutstanding());
                srVendorRateQm.setPoQtyEarly(poDeliveryRating.getDeliveryPieces().getQtyEarly());
                srVendorRateQm.setPoQtyLate(poDeliveryRating.getDeliveryPieces().getQtyLate());
                srVendorRateQm.setPoPercentOutstanding(poDeliveryRating.getDeliveryPieces().getResultOutstanding());
                srVendorRateQm.setPoPercentEarly(poDeliveryRating.getDeliveryPieces().getResultEarly());
                srVendorRateQm.setPoPercentLate(poDeliveryRating.getDeliveryPieces().getResultLate());
                srVendorRateQm.setPoDelivery(poDeliveryRating.getResult());
            }

            /* NC rating info */
            if (!isNull(ncRating)) {
                srVendorRateQm.setNcOverall(ncRating.getTrueRating());
                srVendorRateQm.setNcOverallFinal(ncRating.getFinalRating());
                srVendorRateQm.setNcOverallLots(ncRating.getNcLotsEval());
                srVendorRateQm.setNcOverallPieces(ncRating.getNcPcsEval());
            }
            
            /* Qualitative rating info */
            srVendorRateQm.setQmiOverall(qualitativeRating.getTotalScore());
            
            /* Blended Rate info */
            if (!isNull(blendMonth1Summary)) {
                srVendorRateQm.setDelivery1Month(blendMonth1Summary.getDeliverySummary());
            }
            if (!isNull(blendMonth3Summary)) {
                srVendorRateQm.setDelivery3Month(blendMonth3Summary.getDeliverySummary());
            }
            if (!isNull(blendMonth6Summary)) {
                srVendorRateQm.setDelivery6Month(blendMonth6Summary.getDeliverySummary());
            }
            if (!isNull(blendMonth12Summary)) {
                srVendorRateQm.setDelivery12Month(blendMonth12Summary.getDeliverySummary());
            }
            
        }
    }

    private void saveVendorRateQic(List<SrVendorRateQic> qualitativeRecords) throws Exception {
       
        for(int i=0; i < qualitativeRecords.size(); i++){
            supplierPerformanceDAO.saveSrVendorRateQic(qualitativeRecords.get(i));            

        }       
    }  
    
    /**
     *
     * Set the days early or late; (+) is days late (-) is days early.
     * MUST be positive for days late and negative for days early. 
     * @param delivery
     * @param srBaseScales
     * @param dateDeadline
     * @param dateTarget
     * @param businessUnit
     * @param srCategory
     * @param rateMethod
     * @param earlyShipDays
     * @param lateShipDays
     * @return scaleFactor
     */    
    public BigDecimal getEarlyLateDays(BaseDelivery delivery, List<SrBaseScale> srBaseScales, 
            Date dateDeadline, Date dateTarget, String businessUnit, String srCategory,
            String rateMethod, Long earlyShipDays, Long lateShipDays) {
        
        long daysDiff = gWorkDaysDAO.getNoOfWorkDays(dateDeadline, dateTarget, businessUnit);
        //long daysDiff = DateUtils.differenceInDays(dateDeadline, dateRec);
        long deviation;

        // if daysDiff = 0 then no late or early
        delivery.setDaysEarly(BigDecimal.ZERO);
        delivery.setDaysLate(BigDecimal.ZERO);
        BigDecimal scaleFactor = BigDecimal.ONE;
        if (daysDiff > 0) {  //late
            deviation = daysDiff - lateShipDays;
            if (deviation > 0) {
                delivery.setDaysLate(new BigDecimal(deviation));
            }
            if (rateMethod.equalsIgnoreCase("scale")) {
                SrBaseScale srScale = srBaseScales.stream().filter(scale ->
                                        (scale.getSrCategory().equals(srCategory)) 
                                          && (scale.getDaysEarlyLate() > 0)
                                          && (scale.getDaysEarlyLate() <= daysDiff)
                                          && (scale.getBusinessUnit().equals(businessUnit)))
                                       .sorted(Comparator.comparing(SrBaseScale::getDaysEarlyLate).reversed())
                                       .findFirst()//.get();
                                       .orElse(null);
                if (!isNull(srScale)) {
                    scaleFactor = srScale.getScaleFactor();
                }
            }
        }
        else if (daysDiff < 0) {  //early
            deviation = daysDiff + earlyShipDays;
            if (deviation < 0) {
                delivery.setDaysEarly(new BigDecimal(deviation));
            }
            if (rateMethod.equalsIgnoreCase("scale")) {
                SrBaseScale srScale = srBaseScales.stream().filter(scale ->
                                        (scale.getSrCategory().equals(srCategory)) 
                                          && (scale.getDaysEarlyLate() < 0)
                                          && (scale.getDaysEarlyLate() >= daysDiff)
                                          && (scale.getBusinessUnit().equals(businessUnit)))
                                       .sorted(Comparator.comparing(SrBaseScale::getDaysEarlyLate).reversed())
                                       .findFirst()//.get();
                                       .orElse(null);
                if (!isNull(srScale)) {
                    scaleFactor = srScale.getScaleFactor();
                }
            }
        }
        return scaleFactor;
    }
    
    public Boolean isSupplierActivityDormant(SpSupplierSearch spSupplierSearch, 
            SupplierPerformanceRequestDTO request, SrSetup srSetup, Boolean bySiteCode, 
            EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE activityType, String supplierSite) {
        
        Boolean result;
        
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
        
        result = supplierPerformanceDAO.isSupplerDormant(
                spSupplierSearch.getSupplier(), 
                request.getBusinessUnit(), 
                supplierSite, 
                startYear, 
                startMonth, 
                endYear, 
                endMonth, 
                calcByActiveOrCalendar, 
                spSupplierSearch.getCalcType(), 
                spSupplierSearch.getPartNumber(), 
                spSupplierSearch.getCommodity(),
                bySiteCode,
                activityType);
        
        return result;
    }
    
    
    public SupplierNameResponseDTO validateSupplier(SupplierNameRequestDTO request) {
        
        SupplierNameResponseDTO response = new SupplierNameResponseDTO(); 
        GVendor gVendor = null;
        if (!request.getSupplier().contentEquals("%")) {
            gVendor = gVendorDAO.getGVendor(request.getSupplier(), request.getBusinessUnit());
        }
        if (request.getSupplier().contentEquals("%") || !isNull(gVendor)) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            if (!isNull(gVendor)) {
                response.setMessage("Supplier Name");
                response.setSupplierName(gVendor.getVName());
                response.setBusinessUnit(gVendor.getBusinessUnit());
            }
        }
        else {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage("Invalid Supplier");
        }
        
        return response;
    }
    
    public BaseDTO validatePartNumber(ValidatePNReqestDTO request) {
        
        BaseDTO response = new BaseDTO(); 
        GItemMaster itemMaster = itemDAO.getItemMaster(request.getPartNumber(), request.getBusinessUnit(), null);
        if (!isNull(itemMaster)) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("Part Number is Valid");
        }
        else {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage("Invalid Part Number");
        }
        
        return response;
    }
    
    public BaseDTO validateCommodity(ValidateCommodityRequestDTO request) {
        
        BaseDTO response = new BaseDTO(); 
        GCommCode commodity = supplierCommodityDAO.getCommodity(request.getCommRefNum(), request.getBusinessUnit());
        if (!isNull(commodity)) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("Commodity Code is Valid");
        }
        else {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage("Invalid Commodity Code");
        }
        
        return response;
    }
    
    private void populateSupplierPerformanceSettings(SpRatingResult spRatingResult, SrSetup srSetup) {
        
        SpSettings spSettings = spRatingResult.getSpSettings();
        
        spSettings.setSrSetupPk(srSetup.getSrSetupPk());
        spSettings.setBusinessUnit(srSetup.getBusinessUnit());
        spSettings.setSrCategory(srSetup.getSrCategory());
        spSettings.setSrCategoryDesc(srSetup.getSrCategoryDesc());
        spSettings.setRStatus(srSetup.getRStatus());
        spSettings.setSrCategoryRev(srSetup.getSrCategoryRev());
        
        //RI Delivery
        spSettings.setEarlyShipDays(srSetup.getEarlyShipDays());
        spSettings.setLateShipDays(srSetup.getLateShipDays());
        spSettings.setUseRecDateScheduled(srSetup.getUseRecDateScheduled());
        spSettings.setUseRecDatePromised(srSetup.getUseRecDatePromised());
        spSettings.setUseRecDateMRP(srSetup.getUseRecDateMRP());
        spSettings.setWinOrScaleDel(srSetup.getWinOrScaleDel());
        spSettings.setSrRiScales(srSetupDao.getBaseSrScale(EnumTypes.SUPPLIER_PERFORMANCE_SR_SCALE_TYPE.RECEIVE,
            srSetup.getSrCategory(), srSetup.getBusinessUnit()));
        
        //RI Quality
        spSettings.setQualUsesDateRec(srSetup.getQualUsesDateRec());

        //RI Quality
        spSettings.setPoEarlyShipDays(srSetup.getPoEarlyShipDays());
        spSettings.setPoLateShipDays(srSetup.getPoLateShipDays());
        spSettings.setUsePoDateScheduled(srSetup.getUsePoDateScheduled());
        spSettings.setUsePoDatePromised(srSetup.getUsePoDatePromised());
        spSettings.setUsePoDateMRP(srSetup.getUsePoDateMRP());
        spSettings.setPoRateMethod(srSetup.getPoRateMethod());
        spSettings.setSrPoScales(srSetupDao.getBaseSrScale(EnumTypes.SUPPLIER_PERFORMANCE_SR_SCALE_TYPE.PO,
            srSetup.getSrCategory(), srSetup.getBusinessUnit()));
        
        //CA
        spSettings.setCaPoints(srSetup.getCaPoints());
        spSettings.setCaLateFlwPnts(srSetup.getCaLateFlwPnts());
        spSettings.setCaIncludeLateTasks(srSetup.getIncludeLateTasks());
        spSettings.setCaLatePoints(srSetup.getCaLatePoints());
        spSettings.setCaAllowNegative(srSetup.getCaAllowNegative());
        
        //NC
        spSettings.setNcWeightLots(srSetup.getNcWeightLots());
        spSettings.setNcWeightPieces(srSetup.getNcWeightPieces());
        spSettings.setSrNcScales(srSetupDao.getBaseSrScale(EnumTypes.SUPPLIER_PERFORMANCE_SR_SCALE_TYPE.NC,
            srSetup.getSrCategory(), srSetup.getBusinessUnit()));
    }
    
/*Tried to refactor the code in calculateSupplierRating. Couldn't do it as of now 
    becasue site level ratings need the results from each module. */
//    
//    private void executeRatingModules(SpSupplierSearch spSupplierSearch, 
//            SupplierPerformanceRequestDTO request, SrSetup srSetup, SpRatingResult spSupplierRatingResult, 
//            List<String> childBusinessUnitList, List<String> businessUnitMBUList,
//            Date startDateOfMonth, Date endDateOfMonth, boolean firstResultPopulated,
//            SupplierPerformanceResponseDTO spResponse) throws Exception {
//
//        List<SupplierRIDelivery> riDeliveries = null;
//        List<SupplierRIQuality> riQualities = null;
//        List<SupplierPODelivery> poDeliveries = null;
//        List<SupplierCaTransaction> caTransactions = null;
//        List<SupplierNCLineRecords> nonconformances = null;
//        List<SrVendorRateQic> qualitativeRecords = null;
//        List<SrVendorRateBlend> blendRates = null;
//
//        List<SrDelivery> srDeliveries = new ArrayList<>();
//        riDeliveries = supplierPerformanceReceivingService.executeRIDeliveryRating(
//                calcType, request, srSetup, spSupplierRatingResult, 
//                srDeliveries, childBusinessUnitList, businessUnitMBUList,
//                startDateOfMonth, endDateOfMonth);
//
//        riQualities = supplierPerformanceRIQualityService.executeRIQualityRating(
//                calcType, request, srSetup, spSupplierRatingResult, 
//                childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth);
//
//        poDeliveries = supplierPerformancePoService.executePoDeliveryRating(
//                calcType, request, srSetup, spSupplierRatingResult, 
//                childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth);
//
//        caTransactions = supplierPerformanceCaService.executeCaRating(
//                calcType, request, srSetup, spSupplierRatingResult, 
//                childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth);
//
//        nonconformances = supplierPerformanceNonconformanceService.executeNcRating(
//                calcType, request, srSetup, spSupplierRatingResult, 
//                childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth);
//
//        qualitativeRecords = supplierPerformanceQicService.executeQicRating(
//                request, spSupplierRatingResult);
//
//        blendRates = supplierPerformanceBlendService.executeBlendRating(calcType, 
//                request, srSetup, spSupplierRatingResult, false, "");
//        
//        /* Return only the first rating result (Only Vendor level, no Site level) back to the client */
//        if (EnumTypes.SUPPLIER_PERFORMANCE_BY_PROCESS_TYPE.UI.equals(request.getProcessType())
//                && !firstResultPopulated 
//                && !isNull(spSupplierRatingResult) 
//                && !isNull(spSupplierRatingResult.getBaseVendorRate())
//                && !StringHelper.isNullorEmpty(spSupplierRatingResult.getBaseVendorRate().getVNumber())) {
//            spSupplierRatingResult.setSrSetup(srSetup);
//            spResponse.setSpRatingResult(spSupplierRatingResult);
//            spResponse.setRiDeliveries(riDeliveries);
//            spResponse.setRiQualities(riQualities);
//            spResponse.setPoDeliveries(poDeliveries);
//            spResponse.setCaTransactions(caTransactions);
//            spResponse.setNcLineRecords(nonconformances);
//            spResponse.setSupplierQualitativeRecords(qualitativeRecords);
//            spResponse.setBlendRates(blendRates);
//        }
//        
//    }
}