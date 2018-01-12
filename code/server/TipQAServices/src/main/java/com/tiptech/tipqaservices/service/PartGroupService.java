/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GPartGroupDAO;
import com.tiptech.tipqaservices.dto.GetPartGroupResponseDTO;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author rs
 */
@Service(value = "PartGroupService")
@Scope("singleton")
public class PartGroupService {
    
    @Autowired
    private GPartGroupDAO gPartGroupDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private UserInfo userInfo;
    
    public GetPartGroupResponseDTO getPartGroupList(){
        
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        GetPartGroupResponseDTO response = new GetPartGroupResponseDTO();
        response.setPartGroupList(gPartGroupDAO.getPartGroupList(businessUnitList));
        return response;
    }
    
}
