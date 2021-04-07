// LINT_TAG 7E8A0B4176685A5AEA8B2AC3B848D27F50755F6B95D2D6FE6ABCEFA0B4BD6775
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.api.tcminventory;

import com.tiptech.tipqadatamodel.dto.TCMInventorySaveOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventorySaveOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.GetInventoryRecordForTransactionOutResponseDTO;
import com.tiptech.tipqaservices.dto.SaveTcmTransactionInRecordRequestDTO;
import com.tiptech.tipqaservices.dto.TcmTransactionSnListResponseDTO;
import com.tiptech.tipqaservices.service.TCMInventoryMasterService;
import com.tiptech.tipqaservices.service.TemperatureControlledMaterialService;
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

    @Autowired
    private TemperatureControlledMaterialService temperatureControlledMaterialService;
    
    @RequestMapping(value = "/api/tcm/createInventoryRecord", method = RequestMethod.PUT)
    public @ResponseBody TCMInventorySaveOrUpdateResponseDTO createInventoryRecord(@RequestBody TCMInventorySaveOrUpdateRequestDTO req) throws Throwable {
        TCMInventorySaveOrUpdateResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = tcmInventoryMasterService.saveOrUpdateInventory(req, false);
            }
        } catch (Exception e) {
            response = new TCMInventorySaveOrUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/api/tcm/saveTcmTransactionInRecord", method = RequestMethod.PUT)
    public TcmTransactionSnListResponseDTO saveTcmTransactionInRecord(@RequestBody SaveTcmTransactionInRecordRequestDTO req) {
        TcmTransactionSnListResponseDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = temperatureControlledMaterialService.saveTcmTransactionInRecord(req, true);
            }
        } catch (Exception e) {
            response = new TcmTransactionSnListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/api/tcm/saveTcmTransactionOutRecord", method = RequestMethod.PUT)
    public TcmTransactionSnListResponseDTO saveTcmTransactionOutRecord(@RequestBody GetInventoryRecordForTransactionOutResponseDTO req) {
        TcmTransactionSnListResponseDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = temperatureControlledMaterialService.saveTcmTransactionOutRecord(req);
            }
        } catch (Exception e) {
            response = new TcmTransactionSnListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/api/tcm/saveOrUpdateInventory", method = RequestMethod.PUT)
    public TCMInventorySaveOrUpdateResponseDTO saveOrUpdateInventory(@RequestBody TCMInventorySaveOrUpdateRequestDTO req) {
        TCMInventorySaveOrUpdateResponseDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = tcmInventoryMasterService.saveOrUpdateInventory(req, true);
            }
        } catch (Throwable e) {
            response = new TCMInventorySaveOrUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    
}
