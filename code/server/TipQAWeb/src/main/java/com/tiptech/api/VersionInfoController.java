//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.api;

import com.tiptech.tipqadatamodel.dto.VersionInfoResponse;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.service.VersionInfoService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;

@Controller
public class VersionInfoController {

    final static Logger logger = LogManager.getLogger(VersionInfoController.class);
    
    @Autowired
    VersionInfoService versionInfoService;
    
    @RequestMapping(value = "versionInfo", method = RequestMethod.GET)
    public VersionInfoResponse getVersionInfo(){
        VersionInfoResponse response = new VersionInfoResponse();
        try {
            response = null;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return null; //placeholder.
    }
}
