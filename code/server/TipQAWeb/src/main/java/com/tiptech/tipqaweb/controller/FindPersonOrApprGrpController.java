//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.FindPersonOrApprGrpRequestDTO;
import com.tiptech.tipqaservices.dto.FindPersonOrApprGrpResponseDTO;
import com.tiptech.tipqaservices.service.FindPersonOrApprGrpService;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.LogManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "FindPersonOrApprGrpController")
public class FindPersonOrApprGrpController {
    
    final static Logger logger = LogManager.getLogger(FindPersonOrApprGrpController.class);
    
    @Autowired
    private FindPersonOrApprGrpService findPersonOrApprGrpService;
    
    @RequestMapping(value = "/findPersonOrApprGrp", method = RequestMethod.PUT)
    public FindPersonOrApprGrpResponseDTO findPersonOrApprGrp(@RequestBody FindPersonOrApprGrpRequestDTO request){
        try{
            FindPersonOrApprGrpResponseDTO response = findPersonOrApprGrpService.findPersonOrApprGrp(request);
            return response;
        } catch (Exception e) {
            System.out.println(request.toString());
            logger.error(e.getMessage(), e);
            FindPersonOrApprGrpResponseDTO response = new FindPersonOrApprGrpResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    } 
}