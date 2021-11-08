// LINT_TAG 9B0305CE242E9262ABD77D0DB241E67FCDBE9E9B5F7C6893097558EC673C43DF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.FactoryDAO;
import com.tiptech.tipqadatamodel.domain.GFactoryCode;
import com.tiptech.tipqadatamodel.dto.FindFormFactoryCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.ListFactoryCodeRequestDTO;
import com.tiptech.tipqaservices.dto.FactoryCodeListRequestDTO;
import com.tiptech.tipqaservices.dto.FactoryCodeListResponseDTO;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Dhaivat
 */
@Service(value = "FactoryService")
@Scope("singleton")
public class FactoryService {
    final static Logger logger = LogManager.getLogger(FactoryService.class);
    
    @Autowired
    private FactoryDAO factoryDAO;

    @Autowired
    private BusinessUnitService businessUnitService;
    
    public FactoryCodeListResponseDTO getFactoryCodesBasedOnModule(FactoryCodeListRequestDTO req) {
        FactoryCodeListResponseDTO response = new FactoryCodeListResponseDTO();
        String module = null;
        if(req.getAppliesToAm().equals("T")){
            module = "AM";
        }
        
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GFactoryCode> factoryCodes = factoryDAO.getFactoryCodesBasedOnModule(businessUnits, module);
        List<String> factoryCodeListOfStrings = getListOfFactoryCodesInString(factoryCodes);
        factoryCodeListOfStrings.add("");
        response.setFactoryCodesStringList(factoryCodeListOfStrings);
        return response;
    }
    
    private List<String> getListOfFactoryCodesInString(List<GFactoryCode> factoryCodes) {
        List<String> factoryCodesString = new ArrayList<>();
        if(factoryCodes != null && !factoryCodes.isEmpty()){
            for(GFactoryCode factoryCode: factoryCodes){
                factoryCodesString.add(factoryCode.getFactoryCode());
            }
        }
        return factoryCodesString;
    }
    
    public FactoryCodeListResponseDTO getFactoryCodesPerModule(FindFormFactoryCodeRequestDTO req) {
        FactoryCodeListResponseDTO response = new FactoryCodeListResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<GFactoryCode> factoryCodes = factoryDAO.getFactoryCodesPerModule(businessUnits, req);
        response.setgFactoryCodesList(factoryCodes);
        return response;
    }
    
    public FactoryCodeListResponseDTO listFactoryCodes(ListFactoryCodeRequestDTO req) {
        FactoryCodeListResponseDTO response = new FactoryCodeListResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<GFactoryCode> factoryCodes = factoryDAO.listFactoryCodes(businessUnits, req);
        response.setgFactoryCodesList(factoryCodes);
        return response;
    }
}
