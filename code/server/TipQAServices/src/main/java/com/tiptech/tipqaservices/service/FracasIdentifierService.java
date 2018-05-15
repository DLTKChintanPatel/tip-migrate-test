/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.FracasIdentifierDAO;
import com.tiptech.tipqadatamodel.domain.GFracasIdentifier;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqaservices.dto.FracasIdentifierListResponseDTO;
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
@Service(value = "FracasIdentifierService")
@Scope("singleton")
public class FracasIdentifierService {
    final static Logger logger = LogManager.getLogger(FracasIdentifierService.class);
    
    @Autowired
    private FracasIdentifierDAO fracasIdentifierDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    public FracasIdentifierListResponseDTO getActiveorDeactiveFracasIdentifiersList(BaseRequestDTO req) {
        FracasIdentifierListResponseDTO response = new FracasIdentifierListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GFracasIdentifier> fracasIdentifierList = fracasIdentifierDAO.getAcitveOrDeactiveFracasIdentifier(businessUnits, req.getrStatus());
        List<String> fracasIdentfierList = getListOfFracasIdentifierInString(fracasIdentifierList);
        fracasIdentfierList.add("");
        response.setFracasIdentifierStringList(fracasIdentfierList);
        return response;
    }
    
    private List<String> getListOfFracasIdentifierInString(List<GFracasIdentifier> gFracasIdentifier){
        List<String> fracasIdentifierString = new ArrayList<>();
        if(gFracasIdentifier != null && !gFracasIdentifier.isEmpty()){
            for(GFracasIdentifier factoryCode: gFracasIdentifier){
                fracasIdentifierString.add(factoryCode.getFracasIdentifier());
            }
        }
        return fracasIdentifierString;
    }
}
