/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.PartReplacementSnParameterRequestDTO;
import com.tiptech.tipqaservices.dto.PartReplacementSnParameterResponseDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "PartReplacementService")
@Scope("singleton")
public class PartReplacementService {

    @Autowired
    private ItemDAO itemDAO;
    
    public PartReplacementSnParameterResponseDTO getSNParameter(PartReplacementSnParameterRequestDTO request){
        
        SnSetup snSetup = itemDAO.getSnSetup(request.getBusinessUnit());
        PartReplacementSnParameterResponseDTO response = new PartReplacementSnParameterResponseDTO();
        response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        response.setUniqSnParameter(snSetup.getSnUniqueOrSnPn()); 
        return response;
    }
    
    
}
