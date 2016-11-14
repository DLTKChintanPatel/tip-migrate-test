//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.InspectionListingResponseDTO;
import com.tiptech.tipqaservices.dto.InspectionListingRequestDTO;
import com.tiptech.tipqaservices.service.ReceivingInspectionListingService;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.LogManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

@Controller(value = "IPInspectionListingController")
public class IPInspectionListingController {

    final static Logger logger = LogManager.getLogger(IPInspectionListingController.class);
    
    @Autowired
    ReceivingInspectionListingService inspectionListingService;

    @RequestMapping(value = "/IPInspectionListing", method = RequestMethod.PUT)
    public @ResponseBody InspectionListingResponseDTO ipInspectionListing(@RequestBody InspectionListingRequestDTO req){
        try {
            InspectionListingResponseDTO response = inspectionListingService.getReceivingInspectionListingRecords(
                                        req.getBusinessUnit(),
                                        req.getMasterBusinessUnit(),
                                        req.getOrderNum(), 
                                        req.getOperation(), 
                                        req.getStepOrder(), 
                                        req.getSubStepOrder(), 
                                        req.getIpType(), 
                                        req.getSerials());
            return response;
        } catch (Throwable e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            InspectionListingResponseDTO response = new InspectionListingResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
    }
}
