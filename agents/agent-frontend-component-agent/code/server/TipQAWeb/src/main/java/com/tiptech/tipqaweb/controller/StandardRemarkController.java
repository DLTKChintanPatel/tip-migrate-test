// LINT_TAG 8CCC2E736087D385FDD342F61EC10EFCBC125888794DFE70EA2E2A42A46893DB
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.StandardRemarkRequestDTO;
import com.tiptech.tipqaservices.dto.StandardRemarkResponseDTO;
import com.tiptech.tipqaservices.service.StandardRemarkService;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.LogManager;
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

@RestController(value = "StandardRemarkController")
public class StandardRemarkController {
    
    final static Logger logger = LogManager.getLogger(StandardRemarkController.class);
    
    @Autowired
    StandardRemarkService standardRemarkService;

    @Autowired
    private HttpSession httpSession;
    
    @RequestMapping(value = "/getStandardRemarks", method = RequestMethod.PUT)
    public StandardRemarkResponseDTO findPersonOrApprGrp(@RequestBody StandardRemarkRequestDTO request) {
        StandardRemarkResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2", "AMfrmAMAudit384", "CHfrmChProcess502", "SFEfrmIpFirstReceipt827", "IPfrmIpFirstReceipt121", "GTfrmGTCalibration231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = standardRemarkService.getStandardRemarks(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new StandardRemarkResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
}
