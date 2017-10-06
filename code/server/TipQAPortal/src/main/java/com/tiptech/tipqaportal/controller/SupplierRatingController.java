package com.tiptech.tipqaportal.controller;

import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierRatingDTO;
import com.tiptech.tipqaservices.dto.SupplierRatingHistoryRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierRatingListDTO;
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
    public @ResponseBody SupplierRatingListDTO getSupplierRating(@RequestBody PortalRequestDTO request){
        try {
            SupplierRatingHistoryRequestDTO monthlyResultRequest = new SupplierRatingHistoryRequestDTO();
            monthlyResultRequest.setSupplier(request.getSupplier());
            monthlyResultRequest.setBusinessUnit(request.getBusinessUnit());

            return supplierRatingService.getRatingHistory(monthlyResultRequest);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            SupplierRatingListDTO response = new SupplierRatingListDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }


}
