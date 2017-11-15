/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SupplierPerformanceQualitativeDAO;
import com.tiptech.tipqadatamodel.domain.SpQualitative;
import com.tiptech.tipqadatamodel.domain.SpRatingResult;
import com.tiptech.tipqadatamodel.domain.SpSupplierSearch;
import com.tiptech.tipqadatamodel.domain.SrQicRanks;
import com.tiptech.tipqadatamodel.domain.SrVendorRateQic;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import java.math.BigDecimal;
import java.util.ArrayList;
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
@Service(value = "SupplierPerformanceQicService")
@Scope("singleton")
public class SupplierPerformanceQicService {
    
    final static Logger logger = LogManager.getLogger(SupplierPerformanceReceivingService.class);
    
    @Autowired
    SupplierPerformanceQualitativeDAO supplierPerformanceQualitativeDAO;
    
    private List<SrQicRanks> getSupplierQicRankRecords(String supplierNumber, String businessUnit) {
        
        List<SrQicRanks> resultList = supplierPerformanceQualitativeDAO.getSupplierQualitativeRecords(supplierNumber, businessUnit);
        
        return resultList;
    }
    
    private void calculateQicResult(List<SrVendorRateQic> qicRateList, SpQualitative qualitativeRating) {
        qualitativeRating.setTotalScore(BigDecimal.ZERO);
        qicRateList.forEach((qic) -> {
            qualitativeRating.setTotalScore(qualitativeRating.getTotalScore()
                    .add((BigDecimal.valueOf(qic.getQicRank()).multiply(BigDecimal.valueOf(qic.getQicWeight())))
                            .divide(BigDecimal.valueOf(100L), 2, BigDecimal.ROUND_HALF_UP)));
        });
                
        //Total Score = Sum of qicScore in qicRankList (List<SrQicRanks>s)
//        qualitativeRating.setTotalScore(qicRateList.stream()
//                                    .map(SrVendorRateQic::getQicScore)
//                                    .reduce(BigDecimal.ZERO, BigDecimal::add));
    }
    
    private List<SrVendorRateQic> calculateQicSupplierRating(SpSupplierSearch spSupplierSearch, 
            SupplierPerformanceRequestDTO request, SpQualitative qualitativeRating) throws Exception {
        
        List<SrQicRanks> qicRankList = getSupplierQicRankRecords(spSupplierSearch.getSupplier(), request.getBusinessUnit());
        
        List<SrVendorRateQic> resultList = new ArrayList<>();
        
        if (!Objects.isNull(qicRankList) && !qicRankList.isEmpty()) {

            qicRankList.forEach((dto) -> {
                SrVendorRateQic qicRecord = new SrVendorRateQic();
                qicRecord.setBusinessUnit(dto.getBusinessUnit());
                qicRecord.setQicCode(dto.getQicCode());
                qicRecord.setQicWeight(dto.getQicWeight());
                qicRecord.setQicRank(dto.getRank());
                qicRecord.setSrCategory(dto.getSrCategory());
                qicRecord.setSupplierNumber(dto.getSupplierNumber());
                qicRecord.setSiteCode(dto.getSiteCode());
                qicRecord.setRatingMonth(Long.parseLong(request.getRatingMonth()));
                qicRecord.setRatingYear(Long.parseLong(request.getRatingYear()));
                resultList.add(qicRecord);
            });
            calculateQicResult(resultList, qualitativeRating);
        }
        
        return resultList;
    }
    
    public List<SrVendorRateQic> executeQicRating(SpSupplierSearch spSupplierSearch,
            SupplierPerformanceRequestDTO request, SpRatingResult spSupplierRatingResult) throws Exception {
        
        SpQualitative qualitativeRating = spSupplierRatingResult.getQualitativeRate();

        List<SrVendorRateQic> qualitativeRecords = calculateQicSupplierRating(spSupplierSearch, 
                request, qualitativeRating);
    
        return qualitativeRecords;
    }
    
    public void executeQicSiteRating(SpSupplierSearch spSupplierSearch,
            SupplierPerformanceRequestDTO request, List<SrVendorRateQic> qualitativeRecords, 
            String supplierSite, SpRatingResult spSiteRatingResult) throws Exception {
        
        SpQualitative qualitativeRating = spSiteRatingResult.getQualitativeRate();

        List<SrVendorRateQic> qualitativeSiteRecords = qualitativeRecords.stream().filter(qsr ->
                                !isNull(qsr.getSiteCode()) && qsr.getSiteCode().equals(supplierSite))
                                    .collect(Collectors.toList());
        
        if ((!isNull(qualitativeSiteRecords)) && (qualitativeSiteRecords.size() > 0)) {
            calculateQicResult(qualitativeSiteRecords, qualitativeRating);
        }    
    
    }
    
    public List<SrVendorRateQic> getQualitativeRatingRecords(SupplierPerformanceRequestDTO request) {
        
        List<SrVendorRateQic> resultList = supplierPerformanceQualitativeDAO.getSupplierQualitativeRatingRecords(request.getSupplier(),
                request.getBusinessUnit(), request.getRatingYear(), request.getRatingMonth());
        
        return resultList;
    }
    
}