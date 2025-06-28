// LINT_TAG F3B988194E130B99B238895D861473D087C73AA847DB24E6EC7765DFD375F11D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.SupplierRatingDAO;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.SupplierMonthlyResult;
import com.tiptech.tipqadatamodel.domain.SupplierRating;
import com.tiptech.tipqadatamodel.dto.SupplierMonthlyResultRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierMonthlyResultResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import static java.util.Objects.isNull;

import com.tiptech.tipqadatamodel.util.TipUtils;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author mob
 */
@Service(value = "SupplierMonthlyResultService")
@Scope("singleton")
public class SupplierMonthlyResultService {
    
    final static Logger logger = LogManager.getLogger(SupplierMonthlyResultService.class);
    
    @Autowired
    SupplierRatingDAO supplierRatingDAO;
    
    @Autowired
    BusinessUnitService businessUnitService;
    
    @Autowired
    UserInfo userInfo;

    @Autowired
    private GSetupDAO gSetupDAO;
    
    public SupplierMonthlyResultResponseDTO getMonthlyResults(SupplierMonthlyResultRequestDTO request) throws CloneNotSupportedException {
        SupplierMonthlyResultResponseDTO response = new SupplierMonthlyResultResponseDTO();
        
        List<String> businessUnitMBUList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int max = (int) setup.getMaxRecordCount();
        int maxplus = 0;
        if (max > 0) {
            maxplus = max + 1;
        }

        List<SupplierMonthlyResult> monthlyResultList = supplierRatingDAO.getMonthlyResults(request, businessUnitMBUList, maxplus);
                
        if ("N".equals(request.getOrderBy())) {
            monthlyResultList.sort(Comparator.comparing(SupplierMonthlyResult::getSupplierName, Comparator.nullsFirst(Comparator.naturalOrder())));
        }
        else {
            monthlyResultList.sort(Comparator.comparing(SupplierMonthlyResult::getSupplier));
        }
        //monthlyResultList.sort(Comparator.comparing(SupplierMonthlyResult::("N".equals(request.getOrderBy()) ? getSupplierName : getSupplier)));

        if (monthlyResultList != null && max > 0 && monthlyResultList.size() > max) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
            monthlyResultList.subList(max, monthlyResultList.size()).clear();
        }
        response.setMonthlyResultList(monthlyResultList);
        
        if (!isNull(monthlyResultList) && !monthlyResultList.isEmpty()) {
            List<String> supList = new ArrayList();
            supList.add(monthlyResultList.get(0).getSupplier());
            request.setSupplier(supList);
            populateMonthlyResponseByCalcType(request, response);
        }

        return response;
    }
    
    public SupplierMonthlyResultResponseDTO getMonthlyResultsByCalcType(SupplierMonthlyResultRequestDTO request) throws CloneNotSupportedException {
        SupplierMonthlyResultResponseDTO response = new SupplierMonthlyResultResponseDTO();
        populateMonthlyResponseByCalcType(request, response);
        return response;
    }
    
    public void populateMonthlyResponseByCalcType(SupplierMonthlyResultRequestDTO request, SupplierMonthlyResultResponseDTO response) throws CloneNotSupportedException {
        SupplierMonthlyResultRequestDTO mc = (SupplierMonthlyResultRequestDTO)request.clone();
        List<String> supList = mc.getSupplier();
        String supplier = null;
        if ( supList.size() > 0 ) {
            supplier = supList.get(0);
        }
        boolean manageBySiteCode = userInfo.isActivateSupplierBySiteCode();
        if (!StringHelper.isNullorEmpty(supplier) && !StringHelper.isNullorEmpty(request.getBusinessUnit())) {
            List<SupplierRating> monthlyResultBySupplier = 
                    supplierRatingDAO.getSupplierRating(EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.SUPPLIER, request, manageBySiteCode);
            logger.log(Level.DEBUG, "monthlyResultBySupplier size: " + monthlyResultBySupplier.size());
            response.setMonthlyResultBySupplier(monthlyResultBySupplier);

            List<SupplierRating> monthlyResultByPart = 
                    supplierRatingDAO.getSupplierRating(EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.PART_NUMBER, request, manageBySiteCode);
            logger.log(Level.DEBUG, "monthlyResultByPart size: " + monthlyResultByPart.size());
            response.setMonthlyResultByPart(monthlyResultByPart);
        
            List<SupplierRating> monthlyResultByCommodity = 
                    supplierRatingDAO.getSupplierRating(EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.COMMODITY, request, manageBySiteCode);
            logger.log(Level.DEBUG, "monthlyResultByCommodity size: " + monthlyResultByCommodity.size());
            response.setMonthlyResultByCommodity(monthlyResultByCommodity);
        }
    }
    
}
