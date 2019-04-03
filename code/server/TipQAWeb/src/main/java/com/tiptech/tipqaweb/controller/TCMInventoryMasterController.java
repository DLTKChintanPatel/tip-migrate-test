// LINT_TAG 48A1BCB3EB314D18D64ADDF239FB4C1221D1E5EDE379332B58270E5763BEDCCC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryDeleteOrReactivateRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryListResponseDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryPartDataDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryPartResponseDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryPoValidationDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventorySaveOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventorySaveOrUpdateResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.service.TCMInventoryMasterService;
import static com.tiptech.tipqaweb.controller.DMCategoryController.logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author rafiul
 */
@RestController(value = "TCMInventoryMasterController")
public class TCMInventoryMasterController {
    @Autowired
    private TCMInventoryMasterService tcmInventoryMasterService;
    
    @RequestMapping(value = "tcm/queryTcmInventoryList", method = RequestMethod.PUT)
    public TCMInventoryListResponseDTO queryTcmInventoryList(@RequestBody QueryRequestDTO req) {
        TCMInventoryListResponseDTO response = null;
        try {
            if(true || (req != null && req.validate())) {
                response = tcmInventoryMasterService.queryTcmInventoryList(req);
            }
        } catch (Throwable e) {
            response = new TCMInventoryListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "tcm/saveOrUpdateInventory", method = RequestMethod.PUT)
    public TCMInventorySaveOrUpdateResponseDTO saveOrUpdateInventory(@RequestBody TCMInventorySaveOrUpdateRequestDTO req) {
        TCMInventorySaveOrUpdateResponseDTO response = null;
        try {
            if(true || (req != null && req.validate())) {
                response = tcmInventoryMasterService.saveOrUpdateInventory(req);
            }
        } catch (Throwable e) {
            response = new TCMInventorySaveOrUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "tcm/getMaxContainerVal", method = RequestMethod.PUT)
    public long getMaxContainerVal() {
        long response = tcmInventoryMasterService.getMaxContainerVal();
        return response;
    }
    
    @RequestMapping(value = "tcm/deleteOrReactivateInventory", method = RequestMethod.PUT)
    public BaseDTO deleteOrReactivateDmCategory(@RequestBody TCMInventoryDeleteOrReactivateRequestDTO req) {
        BaseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = tcmInventoryMasterService.deleteOrReactivateInventory(req);
            }
        } catch (Exception e) {
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "tcm/validatePoData", method = RequestMethod.PUT)
    public boolean validatePoData(@RequestBody TCMInventoryPoValidationDTO req) {
        boolean response = false;
        response = tcmInventoryMasterService.validatePoData(req);
        return response;
    }
    
    @RequestMapping(value = "tcm/getAdditionalPartData", method = RequestMethod.PUT)
    public TCMInventoryPartResponseDTO getAdditionalPartData(@RequestBody TCMInventoryPartDataDTO req) {
        return tcmInventoryMasterService.getAdditionalPartData(req);
    }
}
