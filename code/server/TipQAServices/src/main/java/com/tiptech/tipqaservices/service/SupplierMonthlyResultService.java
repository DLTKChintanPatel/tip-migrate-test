/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SupplierRatingDAO;
import com.tiptech.tipqadatamodel.domain.SupplierMonthlyResult;
import com.tiptech.tipqadatamodel.domain.SupplierRating;
import com.tiptech.tipqadatamodel.dto.SupplierMonthlyResultRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierMonthlyResultResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.Comparator;
import java.util.List;
import static java.util.Objects.isNull;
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
    
    @Autowired
    SupplierRatingDAO supplierRatingDAO;
    
    @Autowired
    BusinessUnitService businessUnitService;
    
    
    public SupplierMonthlyResultResponseDTO getMonthlyResults(SupplierMonthlyResultRequestDTO request) {
        SupplierMonthlyResultResponseDTO response = new SupplierMonthlyResultResponseDTO();
        
        List<String> businessUnitMBUList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());

        List<SupplierMonthlyResult> monthlyResultList = 
                supplierRatingDAO.getMonthlyResults(request, businessUnitMBUList);
                
        if ("N".equals(request.getOrderBy())) {
            monthlyResultList.sort(Comparator.comparing(SupplierMonthlyResult::getSupplierName));
        }
        else {
            monthlyResultList.sort(Comparator.comparing(SupplierMonthlyResult::getSupplier));
        }
        //monthlyResultList.sort(Comparator.comparing(SupplierMonthlyResult::("N".equals(request.getOrderBy()) ? getSupplierName : getSupplier)));
                
        response.setMonthlyResultList(monthlyResultList);
        
        if (!isNull(monthlyResultList) && !monthlyResultList.isEmpty()) {
            request.setSupplier(monthlyResultList.get(0).getSupplier());
            populateMonthlyResponseByCalcType(request, response);
        }

        return response;
    }
    
    public SupplierMonthlyResultResponseDTO getMonthlyResultsByCalcType(SupplierMonthlyResultRequestDTO request) {
        SupplierMonthlyResultResponseDTO response = new SupplierMonthlyResultResponseDTO();
        populateMonthlyResponseByCalcType(request, response);
        return response;
    }
    
    public void populateMonthlyResponseByCalcType(SupplierMonthlyResultRequestDTO request, SupplierMonthlyResultResponseDTO response) {
        
        if (!StringHelper.isNullorEmpty(request.getSupplier()) && !StringHelper.isNullorEmpty(request.getBusinessUnit())) {
            List<SupplierRating> monthlyResultBySupplier = 
                    supplierRatingDAO.getSupplierRating(EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.SUPPLIER, request);
            response.setMonthlyResultBySupplier(monthlyResultBySupplier);

            List<SupplierRating> monthlyResultByPart = 
                    supplierRatingDAO.getSupplierRating(EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.PART_NUMBER, request);
            response.setMonthlyResultByPart(monthlyResultByPart);
        
            List<SupplierRating> monthlyResultByCommodity = 
                    supplierRatingDAO.getSupplierRating(EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.COMMODITY, request);
            response.setMonthlyResultByCommodity(monthlyResultByCommodity);
        }
    }
    
}
