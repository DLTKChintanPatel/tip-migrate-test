//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.StandardRemarkRequestDTO;
import com.tiptech.tipqaservices.dto.StandardRemarkResponseDTO;
import com.tiptech.tipqaservices.service.IPStandardRemarkService;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.LogManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class IPStandardRemarkController {
    
    final static Logger logger = LogManager.getLogger(IPStandardRemarkController.class);
    
    @Autowired
    IPStandardRemarkService ipStandardRemarkService;
    
    @RequestMapping(value = "/getStandardRemarks", method = RequestMethod.PUT)
    public StandardRemarkResponseDTO findPersonOrApprGrp(@RequestBody StandardRemarkRequestDTO request){
        try{
            StandardRemarkResponseDTO response = ipStandardRemarkService.getStandardRemarks(request);
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            StandardRemarkResponseDTO response = new StandardRemarkResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
}
