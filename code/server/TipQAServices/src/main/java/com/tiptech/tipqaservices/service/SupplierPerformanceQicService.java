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
    
    public List<SrVendorRateQic> getQualitativeRatingRecords(SupplierPerformanceRequestDTO request) {
        
        List<SrVendorRateQic> resultList = supplierPerformanceQualitativeDAO.getSupplierQualitativeRatingRecords(request.getSupplier(),
                request.getBusinessUnit(), request.getRatingYear(), request.getRatingMonth());
        
        return resultList;
    }
    
    public List<SrQicRanks> getSupplierQicRankRecords(String supplierNumber, String businessUnit) {
        
        List<SrQicRanks> resultList = supplierPerformanceQualitativeDAO.getSupplierQualitativeRecords(supplierNumber, businessUnit);
        
        return resultList;
    }
    
    public List<SrVendorRateQic> executeQicRating(SpSupplierSearch spSupplierSearch,
            SupplierPerformanceRequestDTO request, SpRatingResult spSupplierRatingResult) throws Exception {
        
        List<SrVendorRateQic> qualitativeRecords = calculateQicSupplierRating(spSupplierSearch, 
                request, spSupplierRatingResult);
    
        return qualitativeRecords;
    }
    
    public List<SrVendorRateQic> calculateQicSupplierRating(SpSupplierSearch spSupplierSearch, 
            SupplierPerformanceRequestDTO request, SpRatingResult spSupplierRatingResult) throws Exception {
        
        List<SrQicRanks> qicRankList = getSupplierQicRankRecords(spSupplierSearch.getSupplier(), request.getBusinessUnit());
        
        List<SrVendorRateQic> resultList = new ArrayList<>();
        
        SpQualitative qualitativeRating = spSupplierRatingResult.getQualitativeRate();
        
        qualitativeRating.setTotalScore(BigDecimal.ZERO);
        
        if (!Objects.isNull(qicRankList) && !qicRankList.isEmpty()) {

            qicRankList.forEach((dto) -> {
                SrVendorRateQic qicRecord = new SrVendorRateQic();
                qicRecord.setBusinessUnit(dto.getBusinessUnit());
                qicRecord.setQicCode(dto.getQicCode());
                qicRecord.setQicWeight(dto.getQicWeight());
                qicRecord.setQicRank(dto.getRank());
                qicRecord.setSrCategory(dto.getSrCategory());
                qicRecord.setSupplierNumber(dto.getSupplierNumber());
                qicRecord.setRatingMonth(Long.parseLong(request.getRatingMonth()));
                qicRecord.setRatingYear(Long.parseLong(request.getRatingYear()));
                BigDecimal qicWeight = new BigDecimal(dto.getQicWeight());
                BigDecimal qicRank = new BigDecimal(dto.getRank());
                BigDecimal divisor = new BigDecimal(100);
                BigDecimal qicScore = (qicWeight.multiply(qicRank)).divide(divisor);
                qicRecord.setQicScore(qicScore);
                qualitativeRating.setTotalScore(qualitativeRating.getTotalScore().add(qicScore));
                resultList.add(qicRecord);
            });
        }
        
        
        
        return resultList;
    }
    
    
}