// LINT_TAG 558C5CBFB9320E987A946F6F0F688A868233AEA444EFDBFA54A76CE6E296DA7B
package com.tiptech.api.info;

import com.tiptech.tipqaservices.service.ApplicationHealthService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "ApplicationHealthController")
public class ApplicationHealthController {
    
    final static Logger logger = LogManager.getLogger(ApplicationHealthController.class);
    
    @Autowired
    ApplicationHealthService applicationHealthService;
    
    @RequestMapping(value = "/api/health/dbConnectionInfo", method = RequestMethod.GET)
    public @ResponseBody String getDbConnectionInfo() {
        String response;
        try {
            response = "Database Connection Stats:\n";
            response = response.concat(applicationHealthService.getDatabaseConnectionStats());
        } catch (Throwable th) {            
            logger.error("Exception Occured : " + th.getMessage(), th);
            response = th.getMessage();
        }
        return response;
    }    
}
