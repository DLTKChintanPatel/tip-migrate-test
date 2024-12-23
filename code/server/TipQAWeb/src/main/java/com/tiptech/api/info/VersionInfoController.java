// LINT_TAG E4FD75E778AC5F28BDCB03A8BF0D15430A94F988B8B4443DD601130144095B1A
//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.api.info;

import com.tiptech.tipqadatamodel.dto.VersionInfoResponse;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.service.VersionInfoService;
import jakarta.servlet.ServletContext;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "VersionInfoController")
public class VersionInfoController {

    final static Logger logger = LogManager.getLogger(VersionInfoController.class);
    
    @Autowired
    private VersionInfoService versionInfoService;
    
    @Autowired
    private ServletContext context;
    
    @RequestMapping(value = "/api/getVersionInfo", method = RequestMethod.PUT)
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
