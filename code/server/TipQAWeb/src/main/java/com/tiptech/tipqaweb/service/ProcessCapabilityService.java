/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.ProcessCapabilityDAO;
import com.tiptech.tipqadatamodel.dto.ProcessCapabilityResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPortalRequestDTO;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author lgh
 */

@Service
@Scope("singleton")
public class ProcessCapabilityService {
    @Autowired
    ProcessCapabilityDAO processCapabilityDAO;
    
    public List<ProcessCapabilityResponseDTO> getProcessCapabilities(SupplierPortalRequestDTO aRequest) {
        return processCapabilityDAO.getProcessCapabilities(aRequest);
    }
}
