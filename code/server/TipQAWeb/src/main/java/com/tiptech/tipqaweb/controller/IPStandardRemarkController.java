//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.IPStandardRemarkRequestDTO;
import com.tiptech.tipqaservices.dto.IPStandardRemarkResponseDTO;
import com.tiptech.tipqaservices.service.IPStandardRemarkService;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.LogManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "IPStandardRemarkController")
public class IPStandardRemarkController {
    
    final static Logger logger = LogManager.getLogger(IPStandardRemarkController.class);
    
    @Autowired
    IPStandardRemarkService ipStandardRemarkService;
    
    @RequestMapping(value = "/getStandardRemarks", method = RequestMethod.PUT)
    public IPStandardRemarkResponseDTO findPersonOrApprGrp(@RequestBody IPStandardRemarkRequestDTO request){
        try{
            IPStandardRemarkResponseDTO response = ipStandardRemarkService.getStandardRemarks(request);
            return response;
        } catch (Exception e) {
            System.out.println(request.toString());
            logger.error(e.getMessage(), e);
            IPStandardRemarkResponseDTO response = new IPStandardRemarkResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
}
