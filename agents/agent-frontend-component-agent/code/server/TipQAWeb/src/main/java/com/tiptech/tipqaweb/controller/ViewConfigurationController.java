// LINT_TAG 82DD0140D8E44C82174B21C473BC68C905C679D0B63A8303710BF941144DC238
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

    final static Logger logger = LogManager.getLogger(ViewConfigurationController.class);

    @Autowired
    VeiwConfigurationService viewConfigurationService;

    @RequestMapping(value = "/viewTracableConfiguration", method = RequestMethod.PUT)
    public ViewConfigurationResponseDTO viewTracableConfiguration(@RequestBody ViewConfigurationRequestDTO request) {
        ViewConfigurationResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (request != null && request.validate()) {
                response = viewConfigurationService.viewConfiguration(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ViewConfigurationResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
}
