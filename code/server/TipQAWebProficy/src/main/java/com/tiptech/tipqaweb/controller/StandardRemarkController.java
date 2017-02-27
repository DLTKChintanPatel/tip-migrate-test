//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.StandardRemarkRequestDTO;
import com.tiptech.tipqaservices.dto.StandardRemarkResponseDTO;
import com.tiptech.tipqaservices.service.StandardRemarkService;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.LogManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "IPStandardRemarkController")
public class StandardRemarkController {
    
    final static Logger logger = LogManager.getLogger(StandardRemarkController.class);
    
    @Autowired
    StandardRemarkService ipStandardRemarkService;
    
    @RequestMapping(value = "/getStandardRemarks", method = RequestMethod.PUT)
    public StandardRemarkResponseDTO findPersonOrApprGrp(@RequestBody StandardRemarkRequestDTO request){
        try{
            StandardRemarkResponseDTO response = ipStandardRemarkService.getStandardRemarks(request);
            return response;
        } catch (Exception e) {
            System.out.println(request.toString());
            logger.error(e.getMessage(), e);
            StandardRemarkResponseDTO response = new StandardRemarkResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
}
