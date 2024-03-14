// LINT_TAG 51BA6C65F38AE058B0867C1691C58BA36A67781605BFADA237761E2EA0B584DD
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.FindFormModelNumberRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.InfoDrilldownRequestDTO;
import com.tiptech.tipqaservices.dto.InforDrilldownResponseDTO;
import com.tiptech.tipqaservices.dto.ModelNumberInfoResponseDTO;
import com.tiptech.tipqaservices.service.InfoDrilldownService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

/**
 *
 * @author rjw
 */
@RestController(value = "InfoDrilldownController")
public class InfoDrilldownController {
    final static Logger logger = LogManager.getLogger(CriteriaController.class);
    
    @Autowired
    private InfoDrilldownService drilldownService;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "find/getInfoDrilldown", method = RequestMethod.PUT)
    public InforDrilldownResponseDTO getInfoDrilldown(@RequestBody InfoDrilldownRequestDTO req) {
        InforDrilldownResponseDTO response = null;
        //this end-point is being called from find-form tip-info-drill-down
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

    @RequestMapping(value = "find/getModelNumberInfo", method = RequestMethod.PUT)
    public ModelNumberInfoResponseDTO getModelNumberInfo(@RequestBody FindFormModelNumberRequestDTO req) {
        ModelNumberInfoResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = drilldownService.getModelNumberInfo(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new ModelNumberInfoResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
