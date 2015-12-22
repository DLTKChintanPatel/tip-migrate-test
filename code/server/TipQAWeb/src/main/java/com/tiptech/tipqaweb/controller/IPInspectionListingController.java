//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaweb.dto.InspectionListingResponseDTO;
import com.tiptech.tipqaweb.dto.InspectionListingRequestDTO;
import com.tiptech.tipqaweb.service.ReceivingInspectionListingService;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.LogManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

@Controller
public class IPInspectionListingController {

    final static Logger logger = LogManager.getLogger(IPInspectionListingController.class);
    
    @Autowired
    ReceivingInspectionListingService inspectionListingService;

    @RequestMapping(value = "/IPInspectionListing", method = RequestMethod.PUT)
    public @ResponseBody List<InspectionListingResponseDTO> ipInspectionListing(@RequestBody InspectionListingRequestDTO req){
        try {
            List<InspectionListingResponseDTO> response = inspectionListingService.getReceivingInspectionListingRecords(
                                        req.getBusinessUnit(),
                                        req.getMasterBusinessUnit(),
                                        req.getOrderNum(), 
                                        req.getOperation(), 
                                        req.getStepOrder(), 
                                        req.getSubStepOrder(), 
                                        req.getIpType(), 
                                        req.getSerials());
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            List<InspectionListingResponseDTO> response = new ArrayList();
            response.add(new InspectionListingResponseDTO());
            response.get(0).setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
}
