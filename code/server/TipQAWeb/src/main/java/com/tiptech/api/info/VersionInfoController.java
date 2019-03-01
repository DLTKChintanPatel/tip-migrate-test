//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.api.info;

import com.tiptech.tipqadatamodel.dto.VersionInfoResponse;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.service.VersionInfoService;
import javax.servlet.ServletContext;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

@Controller(value = "VersionInfoController")
public class VersionInfoController {

    final static Logger logger = LogManager.getLogger(VersionInfoController.class);
    
    @Autowired
    private VersionInfoService versionInfoService;
    
    @Autowired
    private ServletContext context;
    
    @RequestMapping(value = "getVersionInfo", method = RequestMethod.PUT)
    public @ResponseBody VersionInfoResponse getVersionInfo(){
        VersionInfoResponse response = new VersionInfoResponse();
        String warPath = context.getRealPath("");
        try {
            response = versionInfoService.getVersionInfo(warPath);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception. " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
