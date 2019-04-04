// LINT_TAG 89BEEF10C6A9AC9214AC5E16836AFA0F1429EA05CA090E4FD04B2EB497B824E8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryDeleteOrReactivateRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryGetMaxContainerDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryListResponseDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryPartDataDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryPartResponseDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryPoValidationDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventorySaveOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventorySaveOrUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryValidatePoResponseDTO;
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
    public TCMInventoryGetMaxContainerDTO getMaxContainerVal() {
        TCMInventoryGetMaxContainerDTO response = new TCMInventoryGetMaxContainerDTO();
        try {
            response.setMaxContainerValue(tcmInventoryMasterService.getMaxContainerVal());
        } catch (Throwable e) {
            response = new TCMInventoryGetMaxContainerDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());;
        }
        return response;
    }
    
    @RequestMapping(value = "tcm/deleteOrReactivateInventory", method = RequestMethod.PUT)
    public BaseDTO deleteOrReactivateInventory(@RequestBody TCMInventoryDeleteOrReactivateRequestDTO req) {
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
    public TCMInventoryValidatePoResponseDTO validatePoData(@RequestBody TCMInventoryPoValidationDTO req) {
        TCMInventoryValidatePoResponseDTO response = new TCMInventoryValidatePoResponseDTO();
        response.setValidData(false);
        try {
            response.setValidData(tcmInventoryMasterService.validatePoData(req));
        } catch (Throwable e) {
            response = new TCMInventoryValidatePoResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());;
        }
        return response;
    }
    
    @RequestMapping(value = "tcm/getAdditionalPartData", method = RequestMethod.PUT)
    public TCMInventoryPartResponseDTO getAdditionalPartData(@RequestBody TCMInventoryPartDataDTO req) {
        TCMInventoryPartResponseDTO response = new TCMInventoryPartResponseDTO();
        try {
            response = tcmInventoryMasterService.getAdditionalPartData(req);
        } catch (Throwable e) {
            response = new TCMInventoryPartResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());;
        }
        return response;
    }
}
