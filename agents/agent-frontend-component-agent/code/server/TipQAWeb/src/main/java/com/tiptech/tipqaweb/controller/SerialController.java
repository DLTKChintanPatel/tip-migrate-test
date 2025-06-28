// LINT_TAG 4681D33E423CB8C287B02F527035B5D6246C14DE3BF0A0A118142190E82AE287
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.WorkOrderRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.GSerialAssignListResponseDTO;
import com.tiptech.tipqaservices.dto.SerialDispositionRequestDTO;
import com.tiptech.tipqaservices.dto.SerialListResponseDTO;
import com.tiptech.tipqaservices.dto.updateGSerialAssignRequestDTO;
import com.tiptech.tipqaservices.dto.updateGSerialAssignResponse;
import com.tiptech.tipqaservices.service.SerialService;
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

@RestController(value = "SerialController")
public class SerialController {
    
    final static Logger logger = LogManager.getLogger(SerialController.class);
    
    @Autowired
    private SerialService serialService;

    @Autowired
    private HttpSession httpSession;
    
    @RequestMapping(value = "serial/dispositionFail", method = RequestMethod.PUT)
    public SerialListResponseDTO serialDispositionValidation ( @RequestBody SerialDispositionRequestDTO req ) {
        SerialListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4","IPfrmIpRecord121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = serialService.serialDispositionValidation(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SerialListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "serial/updateGSerialAssign", method = RequestMethod.PUT)
    public updateGSerialAssignResponse updateGSerialAssign ( @RequestBody updateGSerialAssignRequestDTO req ) {
        updateGSerialAssignResponse response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = serialService.updateGSerialAssign(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new updateGSerialAssignResponse();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "serial/assignCustomerSerial", method = RequestMethod.PUT)
    public GSerialAssignListResponseDTO assignCustomerSerial ( @RequestBody WorkOrderRequestDTO req ) {
        GSerialAssignListResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            response = serialService.assignCustomerSerial(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GSerialAssignListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
