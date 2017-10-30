/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.dto.FindPartNumberRequestDTO;
import com.tiptech.tipqaservices.dto.FindPartNumberResponseDTO;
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
@Service(value = "LookupService")
@Scope("singleton")
public class LookupService {
    
    @Autowired
    ItemDAO itemDao;
    
    @Autowired
    BusinessUnitService businessUnitService;
    
    @Autowired
    private ExportLicenseService exportLicenseSvc;
    
    final static Logger logger = LogManager.getLogger(LookupService.class);
    
    
    public FindPartNumberResponseDTO findPartNumberList(FindPartNumberRequestDTO request) {
        FindPartNumberResponseDTO response = new FindPartNumberResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<GItemMaster> gItemMasterList = itemDao.findPartNumberList(buList, request);
        List<GItemMaster> filteredItemMaster = new ArrayList<>();
        for(GItemMaster item : gItemMasterList){
            if (!exportLicenseSvc.exportRestricted(item.getPartNumber(), "", true)) {  
                filteredItemMaster.add(item);
            }
        }
        response.setgItemMasterList(filteredItemMaster);
        return response;
    }
    
}
