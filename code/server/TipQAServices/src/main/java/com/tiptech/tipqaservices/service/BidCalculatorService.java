// LINT_TAG D3DFCF32C3813CC7A5C0628B8E021160CE307EF6C73475276891CE5A31C0EADF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.dao.SrSetupDAO;
import com.tiptech.tipqadatamodel.dao.BidCalculatorDAO;
import com.tiptech.tipqadatamodel.dao.GVendorSitesDAO;
import com.tiptech.tipqadatamodel.domain.BidCalculatorRating;
import com.tiptech.tipqadatamodel.domain.BidCalculatorRatingFactors;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.dto.BidCalculatorRequestDTO;
import com.tiptech.tipqadatamodel.dto.BidCalculatorResponseDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "BidCalculatorService")
@Scope("singleton")
public class BidCalculatorService {

    final static Logger logger = LogManager.getLogger(BidCalculatorService.class);
    
    @Autowired
    private BidCalculatorDAO supplierManagementDao;
    
    @Autowired
    private SrSetupDAO srSetupDao;
    
    @Autowired
    private GVendorDAO gVendorDAO;
    
    @Autowired
    private BusinessUnitDAO businessUnitDao;
    
    @Autowired
    private GVendorSitesDAO gVendorSitesDAO;
    
    @Autowired
    private UserInfo userInfo;
    
    public BidCalculatorResponseDTO getSupplierData(BidCalculatorRequestDTO request) throws Exception {

        BidCalculatorResponseDTO response = new BidCalculatorResponseDTO();

        List<SrSetup> srSetupList = srSetupDao.getActiveCategories(request.getBusinessUnit());

        GVendor gVendor = gVendorDAO.getGVendor(request.getSupplierId(), request.getBusinessUnit());

        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(request.getBusinessUnit());

        SrSetup srSetup = srSetupList.stream().filter(setup ->
                setup.getSrCategory().equals(gVendor.getSrCategory())
                        && (setup.getBusinessUnit().equals(request.getBusinessUnit())))
                .findFirst()
                .get();

        boolean isActivateSupplierBySiteCode = userInfo.isActivateSupplierBySiteCode();
        request.setIsActivateSupplierBySiteCode(isActivateSupplierBySiteCode);
        List<BidCalculatorRatingFactors> ratingFactors = supplierManagementDao.getSupplierRatingFactors(request);

        List<BidCalculatorRating> rating = new ArrayList();

        if (isActivateSupplierBySiteCode) {
            response.setSiteList(gVendorSitesDAO.getVendorSiteList(request.getSupplierId(), request.getBusinessUnit(), "A", !isActivateSupplierBySiteCode ? "F" : "T", userInfo.getDefaultSiteCode()));
        }
        response.setSupplierId(request.getSupplierId());
        response.setSupplierName(gVendor.getVName());
        response.setRatingType("Supplier");
        response.setCertCreditAmount(srSetup.getCertCreditAmount());
        response.setCertCreditPercent(srSetup.getCertCreditPercnt());
        
        long newestMonth = 0L;
        if(ratingFactors.size() > 0){
            newestMonth = ratingFactors.get(0).getrMnt();
        }
        
        for (BidCalculatorRatingFactors bcRatingFactors : ratingFactors){
            if(bcRatingFactors.getrMnt() == newestMonth){
                BidCalculatorRating bcRating = new BidCalculatorRating();
                String siteCode = isActivateSupplierBySiteCode? gBusinessUnit.getDefaultSiteCode(): null;
                        
                if (isActivateSupplierBySiteCode && !StringHelper.isNullorEmpty(bcRatingFactors.getSiteCode())) {
                    siteCode = bcRatingFactors.getSiteCode();
                }
            
                boolean isSupplierCertified = supplierManagementDao.getSupplierCertification(request, 
                        srSetup.getSrCertFromSmPn(), siteCode);
                bcRating.setCertified(isSupplierCertified);
                if(isActivateSupplierBySiteCode) {
                    bcRating.setSiteCode(bcRatingFactors.getSiteCode());
                }
                if (!StringHelper.isNullorEmpty(srSetup.getBidcalcUseRate())) {
                    bcRating.setRating(getRatingFactor(bcRatingFactors, srSetup.getBidcalcUseRate()));
                }
                rating.add(bcRating);
            }  
        }
        
        response.setSiteRating(rating);
       
        return response;      
        
    }
    
    public BigDecimal getRatingFactor(BidCalculatorRatingFactors ratingFactors, String bidCalcUseRate) throws Exception{
        BigDecimal response = BigDecimal.ZERO;
        
        switch (bidCalcUseRate.toLowerCase()){
            case "o03":
                response = ratingFactors.getO3Month();
                break;
            case "o06":
                response = ratingFactors.getO6Month();
                break;
            case "o12":
                response = ratingFactors.getO12Month();
                break;
            case "q03":
                response = ratingFactors.getQ3Month();
                break;
            case "q06":
                response = ratingFactors.getQ6Month();
                break;
            case "q12":
                response = ratingFactors.getQ12Month();
                break;
            case "d03":
                response = ratingFactors.getD3Month();
                break;
            case "d06":
                response = ratingFactors.getD6Month();
                break;
            case "d12":
                response = ratingFactors.getD12Month();
                break;
            default:
                break;
        }
        
        return response;
        
    }
}
