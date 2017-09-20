/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;


import com.tiptech.tipqadatamodel.dto.SmCreateOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.SmCreateOrUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.SubtierSupplierResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierListResultDTO;
import com.tiptech.tipqadatamodel.dto.SupplierRecoveryList;
import com.tiptech.tipqaservices.dto.SupplierBySiteCodeRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierBySiteCodeResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierListRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierListResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierRecoveryRequestDTO;
import com.tiptech.tipqaservices.service.SupplierMasterService;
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
 * @author rs
 */

@RestController(value = "SupplerMasterController")
public class SupplierMasterController {
    
    final static Logger logger = LogManager.getLogger(SupplierMasterController.class);
    
    @Autowired
    private SupplierMasterService supplierMasterService;
    
    public SupplierMasterController(){
    }
    
    @RequestMapping(value = "/supplierMaster/getSupplierList", method = RequestMethod.PUT)
    public @ResponseBody SupplierListResponseDTO getSupplierList(@RequestBody SupplierListRequestDTO req){
        SupplierListResponseDTO response = null;
        try {
            response = supplierMasterService.getSupplierList(req);
        } catch (Exception e){
            System.out.println(req.toString());
            logger.error(e.getMessage(),e);
            response = new SupplierListResponseDTO();
            //response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/supplierMaster/getSubtierSuppliers", method = RequestMethod.PUT)
    public @ResponseBody SubtierSupplierResponseDTO getSupplierSubtiers(@RequestBody SupplierListRequestDTO req){
        SubtierSupplierResponseDTO response = new SubtierSupplierResponseDTO();
        try {
               response = supplierMasterService.getSupplierSubtiers(req);
        } catch (Exception e){
            System.out.println(req.toString());
            logger.error(e.getMessage(),e);
            //response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }
    
<<<<<<< HEAD
    @RequestMapping(value = "/sm/createOrUpdate", method = RequestMethod.PUT)
    public @ResponseBody SmCreateOrUpdateResponseDTO createOrUpdate(@RequestBody SmCreateOrUpdateRequestDTO req){
        SmCreateOrUpdateResponseDTO response = null;
        try {
            response = supplierMasterService.createOrUpdate(req);
        } catch (Exception e) {
            response = new SmCreateOrUpdateResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
=======
    @RequestMapping(value = "/supplierMaster/supplierRecoveryList", method = RequestMethod.PUT)
    public @ResponseBody SupplierRecoveryList supplierRecoveryList(@RequestBody SupplierRecoveryRequestDTO req){
        SupplierRecoveryList response = new SupplierRecoveryList();
        try {
            response = supplierMasterService.getSupplierRecoveryList(req);
        } catch (Exception e){
            logger.error(e.getMessage(),e);
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }
>>>>>>> f9590dcada0b6faf140c38051e30d2d9ce190ed5
}
