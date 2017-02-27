/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SupplierProcessCapabilityDAO;
import com.tiptech.tipqadatamodel.dto.SupplierProcessCapabilityResponseDTO;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import java.util.List;
import static java.util.Objects.isNull;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author lgh
 */

@Service(value = "SupplierProcessCapabilityService")
@Scope("singleton")
public class SupplierProcessCapabilityService {
    @Autowired
    SupplierProcessCapabilityDAO processCapabilityDAO;
    
    public List<SupplierProcessCapabilityResponseDTO> getProcessCapabilities(PortalRequestDTO aRequest) {
        if(isNull(aRequest)){
            throw new IllegalArgumentException(objToString(aRequest, PortalRequestDTO.class));
        }
        return processCapabilityDAO.getProcessCapabilities(aRequest);
    }
}
