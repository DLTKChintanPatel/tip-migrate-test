/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierRIDeliveryResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.service.SupplierPerformanceService;
import java.util.ArrayList;
import java.util.List;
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
 * @author mob
 */
@RestController(value = "SupplierPerformanceController")
public class SupplierPerformanceController {
    final static Logger logger = LogManager.getLogger(SupplierPerformanceController.class);

    @Autowired
    SupplierPerformanceService supplierPerformanceService;
    
    /** @TODO Need to return a list or an array of multiple DTOs-
     * SupplierRIDeliveryResponseDTO, 
     * SupplierRIQualityResponseDTO,
     * SupplierPODeliveryResponseDTO, 
     * SupplierNonConformanceResponseDTO, 
     * SupplierCorrectiveActionResponseDTO,
     * SupplierRatingResponseDTO,
     * SupplierBlendedResponseDTO, and so on
     */
    @RequestMapping(value = "/SupplierPerformance/calculateSupplierRating", method = RequestMethod.PUT)
    public @ResponseBody SupplierPerformanceResponseDTO calculateSupplierRating(@RequestBody SupplierPerformanceRequestDTO req){
        SupplierPerformanceResponseDTO response;
        try {
            response = supplierPerformanceService.calculateSupplierRating(req);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("Supplier Performance Results");
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            //List<SupplierRIDeliveryResponseDTO> response = new ArrayList();
            //response.add(new SupplierRIDeliveryResponseDTO());
            //response.get(0).setMessage("Service failed due to unexpected exception.");
            response = new SupplierPerformanceResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
}
