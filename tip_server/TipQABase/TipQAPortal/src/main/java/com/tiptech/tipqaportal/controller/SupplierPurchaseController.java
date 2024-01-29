package com.tiptech.tipqaportal.controller;

import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPurchaseResponseDTO;
import com.tiptech.tipqaservices.service.SupplierPurchaseService;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

/**
 *
 * @author Rich Werning
 */

@Controller
public class SupplierPurchaseController {
    
    final static Logger logger = LogManager.getLogger(SupplierPurchaseController.class);
    
    @Autowired
    SupplierPurchaseService supplierPurchaseService;
    
    @RequestMapping(value = "/SupplierPurchaseOrder", method = RequestMethod.PUT)
    public @ResponseBody List<SupplierPurchaseResponseDTO> getSupplierPurchase(@RequestBody PortalRequestDTO req){
        try {
            return supplierPurchaseService.getSupplierPurchaseOrder(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            List<SupplierPurchaseResponseDTO> response = new ArrayList();
            response.add(new SupplierPurchaseResponseDTO());
            response.get(0).setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
}
