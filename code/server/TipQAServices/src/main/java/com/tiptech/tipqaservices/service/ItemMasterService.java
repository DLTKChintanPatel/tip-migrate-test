/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.dto.GItemMasterPartInfoRequestDTO;
import com.tiptech.tipqadatamodel.dto.GItemMasterPartInfoResponseDTO;
import com.tiptech.tipqaservices.dto.ItemMasterGetItemRequestDTO;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "ItemMasterService")
@Scope("singleton")
public class ItemMasterService {

    @Autowired
    ItemDAO itemDao;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    final static Logger logger = LogManager.getLogger(ItemMasterService.class);
    
    public String getTraceBySerialNumber(ItemMasterGetItemRequestDTO request) throws Exception{
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        String traceBySerialStatus = "";
        GItemMaster gItemMaster = itemDao.getItemMaster(request.getPartNum(), businessUnits);
            
        try{
            traceBySerialStatus = gItemMaster.getTraceBySerialNumber(); 
        }catch(Throwable th){
           String err = "Bad request parameter passed to getItemMaster(). Parameters = " + request.toString();
           logger.error(th.getMessage());
           return err;
        }
        return traceBySerialStatus;
    }
    
    public GItemMasterPartInfoResponseDTO getPartInfo(GItemMasterPartInfoRequestDTO request) throws Exception{
        
        GItemMasterPartInfoResponseDTO response = itemDao.getPartInfo(request);
        
        return response;      
        
    }
}
