package com.tiptech.tipqaportal.controller;

import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierCommodityResponseDTO;
import com.tiptech.tipqaservices.service.SupplierCommodityService;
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
public class SupplierCommodityController {
    
    final static Logger logger = LogManager.getLogger(SupplierCommodityController.class);
    
    @Autowired
    SupplierCommodityService supplierCommodityService;
    
    @RequestMapping(value = "/SupplierCommodityStatus", method = RequestMethod.PUT)
    public @ResponseBody List<SupplierCommodityResponseDTO> getSupplierCommodity(@RequestBody PortalRequestDTO req){
        try {
            return supplierCommodityService.getSupplierCommodityStatus(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            List<SupplierCommodityResponseDTO> response = new ArrayList();
            response.add(new SupplierCommodityResponseDTO());
            response.get(0).setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
}
