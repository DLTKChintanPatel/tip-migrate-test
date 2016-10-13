//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.ViewConfigurationRequestDTO;
import com.tiptech.tipqaservices.dto.ViewConfigurationResponseDTO;
import com.tiptech.tipqaservices.service.VeiwConfigurationService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "ViewConfigurationController")
public class ViewConfigurationController {
    
    final static Logger logger = LogManager.getLogger(FindPersonOrApprGrpController.class);
    
    @Autowired
    VeiwConfigurationService viewConfigurationService;
    
    @RequestMapping(value = "/viewTracableConfiguration", method = RequestMethod.PUT)
    public ViewConfigurationResponseDTO viewTracableConfiguration(@RequestBody ViewConfigurationRequestDTO request){
        try{
            ViewConfigurationResponseDTO response = viewConfigurationService.viewConfiguration(request);
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            ViewConfigurationResponseDTO response = new ViewConfigurationResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
}
