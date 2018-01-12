/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GProcessCodesDAO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ProcessCodeListDTO;
import java.sql.SQLException;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author rs
 */
@Service(value = "ProcessCodeService")
@Scope("singleton")
public class ProcessCodeService {
    
    @Autowired
    private GProcessCodesDAO gprocessCodesDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private UserInfo userInfo;
    
    
    
    public ProcessCodeListDTO getProcessCodeList(){
        
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        ProcessCodeListDTO response = new ProcessCodeListDTO();
        response.setProcessCodesList(gprocessCodesDAO.getProcessCodesForAM(businessUnitList));
        return response;
    }
    
    
}
