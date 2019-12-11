// LINT_TAG 50FA63CC6915122A8242055806EBF9294E33CD0DCB1B81EC593CAB0CF1BE580A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.api.tcminventory;

import com.tiptech.tipqadatamodel.dto.TCMInventorySaveOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventorySaveOrUpdateResponseDTO;
import com.tiptech.tipqaservices.service.TCMInventoryMasterService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author Dhaivat
 */
 @RestController(value = "TcmInventoryControllerAPI")
public class TcmInventoryController {
   
    
    final static Logger logger = LogManager.getLogger(TcmInventoryController.class);
    
    @Autowired
    private TCMInventoryMasterService tcmInventoryMasterService;
    
    @RequestMapping(value = "/api/tcm/createInventoryRecord", method = RequestMethod.PUT)
    public @ResponseBody TCMInventorySaveOrUpdateResponseDTO createInventoryRecord(@RequestBody TCMInventorySaveOrUpdateRequestDTO req) throws Throwable {
        TCMInventorySaveOrUpdateResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = tcmInventoryMasterService.saveOrUpdateInventory(req);
            }
        } catch (Exception e) {
            response = new TCMInventorySaveOrUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
}
