/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.DuplicateSrCategoryResponseDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.SrCategoryListRequestDTO;
import com.tiptech.tipqaservices.dto.SrCategoryListResponseDTO;
import com.tiptech.tipqaservices.dto.SrCategoryRequestDTO;
import com.tiptech.tipqaservices.dto.SrCategoryResponseDTO;
import com.tiptech.tipqaservices.dto.SrCategoryUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SrCategoryUpdateResponseDTO;
import com.tiptech.tipqaservices.service.SupplierCategoryService;
import static com.tiptech.tipqaweb.controller.AuditController.logger;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "SupplierCategoryController")
public class SupplierCategoryController {

    final static Logger logger = LogManager.getLogger(SupplierCategoryController.class);

    @Autowired
    SupplierCategoryService supplierCategoryService;

    @RequestMapping(value = "/configuration/suppliercategory/list", method = RequestMethod.PUT)
    public SrCategoryListResponseDTO getSupplierCategoryList(@RequestBody SrCategoryListRequestDTO request) {
        SrCategoryListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = supplierCategoryService.getSupplierCategories(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SrCategoryListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/configuration/suppliercategory/get", method = RequestMethod.PUT)
    public SrCategoryResponseDTO getSupplierCategoryList(@RequestBody SrCategoryRequestDTO request) {
        SrCategoryResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = supplierCategoryService.getSupplierCategory(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SrCategoryResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/configuration/suppliercategory/byName", method = RequestMethod.PUT)
    public SrCategoryResponseDTO getSupplierCategory(@RequestBody SrCategoryRequestDTO request) {
        SrCategoryResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = supplierCategoryService.getCategoryByName(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SrCategoryResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/configuration/suppliercategory/getduplicatecategory", method = RequestMethod.PUT)
    public DuplicateSrCategoryResponseDTO checkForDuplicateSrCategory(@RequestBody SrCategoryRequestDTO request) {
        DuplicateSrCategoryResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = supplierCategoryService.isCategoryAlreadyExist(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DuplicateSrCategoryResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    /**
     * This will be used to create as well as update Supplier Category.
     *
     */
    @RequestMapping(value = "/configuration/suppliercategory/update", method = RequestMethod.PUT)
    public SrCategoryUpdateResponseDTO updateSupplierCategory(@RequestBody SrCategoryUpdateRequestDTO request) {
        SrCategoryUpdateResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = supplierCategoryService.createOrUpdateSrCategory(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SrCategoryUpdateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/configuration/suppliercategory/delete", method = RequestMethod.PUT)
    public SrCategoryUpdateResponseDTO deleteSupplierCategory(@RequestBody SrCategoryUpdateRequestDTO request) {
        SrCategoryUpdateResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = supplierCategoryService.deleteSrCategory(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SrCategoryUpdateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

}
