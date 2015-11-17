//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaweb.dto.InspectionListingResponseDTO;
import com.tiptech.tipqaweb.dto.InspectionListingRequestDTO;
import com.tiptech.tipqaweb.service.ReceivingInspectionListingService;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

@Controller
public class IPInspectionListingController {

    @Autowired
    ReceivingInspectionListingService inspectionListingService;

    @RequestMapping(value = "/IPInspectionListing", method = RequestMethod.PUT)
    public @ResponseBody List<InspectionListingResponseDTO> ipInspectionListing(@RequestBody InspectionListingRequestDTO req) throws Exception{
        StringBuilder serialsStr = new StringBuilder();
        if (req.getSerials() != null){
            for (String serial : req.getSerials()) {
                serialsStr.append("'");
                serialsStr.append(serial);
                serialsStr.append("', ");
            }
        }
        List<InspectionListingResponseDTO> stuff = inspectionListingService.getReceivingInspectionListingRecords(
                                    req.getBusinessUnit(),
                                    req.getMasterBusinessUnit(),
                                    req.getOrderNum(), 
                                    req.getOperation(), 
                                    req.getStepOrder()+"", 
                                    req.getStepOrder()+"", 
                                    req.getIpType(), 
                                    serialsStr.toString());
        return stuff;
    }
}
