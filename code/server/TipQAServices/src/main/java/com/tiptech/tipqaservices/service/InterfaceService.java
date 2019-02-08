// LINT_TAG 4F18D4CA9C858D466698AAC413ED8EE45D52DD76FD7E6219E5008377354F12E6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileListResponseDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author mob
 */
@Service(value = "InterfaceService")
@Scope("singleton")
public class InterfaceService {
    
    final static Logger logger = LogManager.getLogger(InterfaceService.class);
    
    @Autowired
    private InterfaceDAO interfaceDAO;

    public InterfaceProfileListResponseDTO getInterfaceProfiles(String businessUnit) {
        InterfaceProfileListResponseDTO response = new InterfaceProfileListResponseDTO();
        
        List<InterfaceProfileToBuDTO> interfaceProfiles = interfaceDAO.getInterfaceProfiles(businessUnit);
        response.setInterfaceProfileToBuDTO(interfaceProfiles);
        
        return response;
    }
    
}
