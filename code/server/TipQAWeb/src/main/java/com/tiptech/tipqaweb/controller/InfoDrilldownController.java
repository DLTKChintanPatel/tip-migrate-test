package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.InfoDrilldownRequestDTO;
import com.tiptech.tipqaservices.dto.InforDrilldownResponseDTO;
import com.tiptech.tipqaservices.service.InfoDrilldownService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author rjw
 */
@RestController(value = "InfoDrilldownController")
public class InfoDrilldownController {
    final static Logger logger = LogManager.getLogger(CriteriaController.class);
    
    @Autowired
    private InfoDrilldownService drilldownService;

    @RequestMapping(value = "find/getInfoDrilldown", method = RequestMethod.PUT)
    public InforDrilldownResponseDTO getInfoDrilldown(@RequestBody InfoDrilldownRequestDTO req) {
        InforDrilldownResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = drilldownService.getInfoDrilldown(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new InforDrilldownResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }    
}
