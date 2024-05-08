package com.tiptech.tipqaportal.controller;

import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.PortalCorrectiveActionResponseDTO;
import com.tiptech.tipqaservices.service.CorrectiveActionService;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.stereotype.Controller;

@Controller
public class CorrectiveActionController {

    final static Logger logger = LogManager.getLogger(CorrectiveActionController.class);
    
    @Autowired
    private CorrectiveActionService correctiveActionService;

    public CorrectiveActionController() {
    }

    @RequestMapping(value = "/PortalCorrectiveActions", method = RequestMethod.PUT)
    public @ResponseBody List<PortalCorrectiveActionResponseDTO> portalCorrectiveActions(@RequestBody PortalRequestDTO req) {
        List<PortalCorrectiveActionResponseDTO> resp = new ArrayList();
        try {
            resp = correctiveActionService.getPortalCorrectiveActionRecords(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            return null;
        }
        return resp;
    }
}
