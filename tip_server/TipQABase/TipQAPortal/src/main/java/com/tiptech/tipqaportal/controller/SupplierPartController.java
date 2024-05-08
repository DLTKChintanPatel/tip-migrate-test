package com.tiptech.tipqaportal.controller;

import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPartResponseDTO;
import com.tiptech.tipqaservices.service.SupplierPartService;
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
public class SupplierPartController {
    
    final static Logger logger = LogManager.getLogger(SupplierPartController.class);
    
    @Autowired
    SupplierPartService supplierPartService;
    
    @RequestMapping(value = "/SupplierPartStatus", method = RequestMethod.PUT)
    public @ResponseBody List<SupplierPartResponseDTO> getSupplierPart(@RequestBody PortalRequestDTO req){
        try {
            return supplierPartService.getSupplierPartStatus(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            List<SupplierPartResponseDTO> response = new ArrayList();
            response.add(new SupplierPartResponseDTO());
            response.get(0).setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
}
