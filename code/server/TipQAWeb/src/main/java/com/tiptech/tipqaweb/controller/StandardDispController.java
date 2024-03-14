// LINT_TAG 1697D344079F6DF1B3EEEDB515F39EF556AA2D36C2633B04E5E4097C50AFBE5
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.StandardDispRequestDTO;
import com.tiptech.tipqaservices.dto.StandardDispResponseDTO;
import com.tiptech.tipqaservices.service.StandardDispService;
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

@RestController(value = "StandardDispController")
public class StandardDispController {
    final static Logger logger = LogManager.getLogger(StandardDispController.class);    

    @Autowired
    StandardDispService standardDispService;

    @Autowired
    private HttpSession httpSession;
    
    @RequestMapping(value = "/getStandardDisp", method = RequestMethod.PUT)
    public StandardDispResponseDTO getStandardDisp(@RequestBody StandardDispRequestDTO request) {
        StandardDispResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHtsProduct503", "CHtsComplaint503", "NCtsCreatePreNew349","NCtsCreatePreSupRvw349","NCtsCreatePrePredis349", "NCtsCauseCorrect349",
        "NCtsDisposition349", "NCtsDisposition349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = standardDispService.getStandardDisp(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new StandardDispResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }    
}
