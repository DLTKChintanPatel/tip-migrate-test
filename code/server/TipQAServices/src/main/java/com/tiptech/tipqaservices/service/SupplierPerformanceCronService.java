// LINT_TAG 1E3C8CF9EE355AF38C45CA591028EABF6D81CE4CB506B8D19580533B92B5E82A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.PropertyNamingStrategy;
import com.fasterxml.jackson.databind.cfg.MapperConfig;
import com.fasterxml.jackson.databind.introspect.AnnotatedMethod;
import com.tiptech.tipqadatamodel.dao.SupplierPerformanceCronDAO;
import com.tiptech.tipqadatamodel.domain.SupplierMonthlyResultOptions;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceResponseDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author mob
 */
@Service(value = "SupplierPerformanceCronService")
@Scope("singleton")
public class SupplierPerformanceCronService {
    
    public static final String EPOQUE = "1899-12-30";
    
    final static Logger logger = LogManager.getLogger(SupplierPerformanceCronService.class);

    @Autowired
    private SupplierPerformanceCronDAO supplierPerformanceCronDAO;
    
    @Autowired
    private SupplierPerformanceService supplierPerformanceService;

    public SupplierPerformanceCronService() {
    }
    
    
    
    public SupplierPerformanceResponseDTO calculateSupplierRating(SupplierPerformanceRequestDTO request) throws Exception {
        
        SupplierPerformanceResponseDTO spResponse = new SupplierPerformanceResponseDTO();
        
        String ratingConfig = supplierPerformanceCronDAO.getSuppliersRatingConfig(request);

//        ratingConfig = "{\"TSRMnthRsltOptions.Data\":{\"CalcTypeSet\":\"[ctVendor,ctPartNumber]\",\"SupplierNum\":\"MBUVENDOR\",\"PartNum\":\"11111\",\"CommCode\":\"\",\"PrintGrp\":\"\",\"MM\":\"01\",\"YYYY\":\"2015\",\"EndMM\":\"02\",\"EndYYYY\":\"2015\",\n" +
//                        "\"RatingType\":\"ALL\",\"DateGreater\":\"1899-12-30\",\"DateLess\":\"1899-12-30\",\"MonthBtns\":\"trbRange\",\"WhatIf\":false,\"SRCategory\":\"\",\"SRCategory_Partnbr\":\"DEFAULT\",\"SRCategory_CommRef\":\"DEFAULT\",\n" +
//                        "\"SiteLevelRating\":false,\"SiteCode\":\"\",\"IncludeChildSuppliers\":false,\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"mob\",\"ErrorLoggingName\":\"Warnings\"}}";

        SupplierMonthlyResultOptions supplierMonthlyResultOptions = null;
        
        if (!StringHelper.isNullorEmpty(ratingConfig)) {
            ObjectMapper mapper = new ObjectMapper();
            mapper.setPropertyNamingStrategy(new PropertyNamingStrategy.UpperCamelCaseStrategy () {
                @Override
                public String nameForGetterMethod(final MapperConfig<?> config, final AnnotatedMethod method, final String defaultName) {
                    final JsonProperty annotation = method.getAnnotation(JsonProperty.class);
                    if (annotation != null) {
                        return annotation.value();
                    }
                    return super.nameForGetterMethod(config, method, defaultName);
                }
            });
            supplierMonthlyResultOptions = mapper.readValue(ratingConfig, SupplierMonthlyResultOptions.class);
            logger.debug(supplierMonthlyResultOptions.supplierMonthlyResultConfig.calcTypeSet);
            logger.debug(supplierMonthlyResultOptions.supplierMonthlyResultConfig.supplierNum);
            logger.debug(supplierMonthlyResultOptions.supplierMonthlyResultConfig.monthBtns);
            
            if (!StringHelper.isNullorEmpty(supplierMonthlyResultOptions.supplierMonthlyResultConfig.supplierNum)) {
                request.setSupplier(supplierMonthlyResultOptions.supplierMonthlyResultConfig.supplierNum);
            }
            if (!StringHelper.isNullorEmpty(supplierMonthlyResultOptions.supplierMonthlyResultConfig.partNum)) {
                request.setPartNumber(supplierMonthlyResultOptions.supplierMonthlyResultConfig.partNum);
            }
            if (!StringHelper.isNullorEmpty(supplierMonthlyResultOptions.supplierMonthlyResultConfig.commCode)) {
                request.setPartNumber(supplierMonthlyResultOptions.supplierMonthlyResultConfig.commCode);
            }
            if (!StringHelper.isNullorEmpty(supplierMonthlyResultOptions.supplierMonthlyResultConfig.printGrp)) {
                request.setPrintGroup(supplierMonthlyResultOptions.supplierMonthlyResultConfig.printGrp);
            }
            if (!StringHelper.isNullorEmpty(supplierMonthlyResultOptions.supplierMonthlyResultConfig.mm)) {
                request.setRatingMonth(supplierMonthlyResultOptions.supplierMonthlyResultConfig.mm);
            }
            if (!StringHelper.isNullorEmpty(supplierMonthlyResultOptions.supplierMonthlyResultConfig.yyyy)) {
                request.setRatingYear(supplierMonthlyResultOptions.supplierMonthlyResultConfig.yyyy);
            }
            if (!StringHelper.isNullorEmpty(supplierMonthlyResultOptions.supplierMonthlyResultConfig.endMM)) {
                request.setRatingEndMonth(supplierMonthlyResultOptions.supplierMonthlyResultConfig.endMM);
            }
            if (!StringHelper.isNullorEmpty(supplierMonthlyResultOptions.supplierMonthlyResultConfig.endYYYY)) {
                request.setRatingEndYear(supplierMonthlyResultOptions.supplierMonthlyResultConfig.endYYYY);
            }
            if (!StringHelper.isNullorEmpty(supplierMonthlyResultOptions.supplierMonthlyResultConfig.srCategory_commRef)) {
                request.setSrCategoryCommodity(supplierMonthlyResultOptions.supplierMonthlyResultConfig.srCategory_commRef);
            }
            if (!StringHelper.isNullorEmpty(supplierMonthlyResultOptions.supplierMonthlyResultConfig.srCategory_partNumber)) {
                request.setSrCategoryPartNumber(supplierMonthlyResultOptions.supplierMonthlyResultConfig.srCategory_partNumber);
            }
            if (!StringHelper.isNullorEmpty(supplierMonthlyResultOptions.supplierMonthlyResultConfig.siteCode)) {
                request.setSiteCode(supplierMonthlyResultOptions.supplierMonthlyResultConfig.siteCode);
            }
            
            request.setSrCategoryCommodity(supplierMonthlyResultOptions.supplierMonthlyResultConfig.includeChildSuppliers);
            if ("ALL".equalsIgnoreCase(supplierMonthlyResultOptions.supplierMonthlyResultConfig.ratingType)){
                request.setRatingByCommodityCode(Boolean.TRUE);
                request.setRatingByPartNumber(Boolean.TRUE);
                request.setRatingBySupplier(Boolean.FALSE);
            }
          //  if (!EPOQUE.equals(supplierMonthlyResultOptions.supplierMonthlyResultConfig.dateLess)){
          //  }
          //  if (!EPOQUE.equals(supplierMonthlyResultOptions.supplierMonthlyResultConfig.dateGreater)){
          //  }
            AgentInfoDTO agentInfo = null;
            spResponse = supplierPerformanceService.calculateSupplierRating(request, false, agentInfo);
        }
     
        return spResponse;
    }
    
    
}
