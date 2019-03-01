// LINT_TAG 8D07E68DF23048E70EB8B8E615075B5E9C6DD8DB31602D20E8EC98F3867DAC9F
package com.tiptech.tipqaweb.controller;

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
import org.springframework.stereotype.Controller;

/**
 *
 * @author rjw
 */
@Controller(value = "InfoDrilldownController")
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
