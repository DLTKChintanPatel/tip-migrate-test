/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.SrCategoryListRequestDTO;
import com.tiptech.tipqaservices.dto.SrCategoryListResponseDTO;
import com.tiptech.tipqaservices.service.SupplierCategoryService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "SupplierCategoryController")
public class SupplierCategoryController {
    final static Logger logger = LogManager.getLogger(SupplierCategoryController.class);    
    
    @Autowired
    SupplierCategoryService supplierCategoryService;
    
    @RequestMapping(value = "/configuration/suppliercategory/list", method = RequestMethod.PUT)
    public SrCategoryListResponseDTO getSupplierCategoryList(@RequestBody SrCategoryListRequestDTO request){
        SrCategoryListResponseDTO response;
        try {
            response = supplierCategoryService.getSupplierCategories(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SrCategoryListResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }    

}
