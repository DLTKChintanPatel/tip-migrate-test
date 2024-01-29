package com.tiptech.tipqaportal.controller;

import com.tiptech.tipqadatamodel.domain.SrVendorRate;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierRatingDTO;
import com.tiptech.tipqaservices.service.SupplierRatingService;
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
public class SupplierRatingController {

    final static Logger logger = LogManager.getLogger(SupplierRatingController.class);
    
    @Autowired
    SupplierRatingService supplierRatingService;
    
    @RequestMapping(value = "/SupplierRating", method = RequestMethod.PUT)
    public @ResponseBody List<SupplierRatingDTO> getSupplierRating(@RequestBody PortalRequestDTO req){
        try {
            return supplierRatingService.getSupplierRating(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            List<SupplierRatingDTO> response = new ArrayList();
            response.add(new SupplierRatingDTO());
            response.get(0).setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
    
}
