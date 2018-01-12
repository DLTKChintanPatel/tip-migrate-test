/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GCommCodeDAO;
import com.tiptech.tipqaservices.dto.GetCommodityCodesResponseDTO;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author rs
 */
@Service(value = "CommodityCodeService")
@Scope("singleton")
public class CommodityCodeService {
    
    @Autowired
    private GCommCodeDAO gCommCodeDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private UserInfo userInfo;
    
    public GetCommodityCodesResponseDTO getCommodityCodeList(){
        
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        GetCommodityCodesResponseDTO response = new GetCommodityCodesResponseDTO();
        response.setCommodityCodeList(gCommCodeDAO.getCommCodeList(businessUnitList));
        return response;
    }
    
}
