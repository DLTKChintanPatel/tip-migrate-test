// LINT_TAG C1A57265726BF4AE6873D2C9F698D7EEB0AB4C9B7390D49F1BA19BE26616E20B
package com.tiptech.tipqaweb.controller.codemaintenance;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryStatusDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.TCMInventoryStatusListRequestDTO;
import com.tiptech.tipqaservices.dto.TCMInventoryStatusListResponseDTO;
import com.tiptech.tipqaservices.dto.TCMInventoryStatusResponseDTO;
import com.tiptech.tipqaservices.dto.TCMTransactionUpdateLocationCodeDTO;
import com.tiptech.tipqaservices.service.TCMCodeMaintenanceService;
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

@RestController(value = "TCMInventoryStatusController")
public class TCMInventoryStatusController {

    final static Logger logger = LogManager.getLogger(TCMInventoryStatusController.class);

    @Autowired
    private TCMCodeMaintenanceService TCMCodeMaintenanceService;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "/tcm/cm/inventoryStatus/getStatusList", method = RequestMethod.PUT)
    public TCMInventoryStatusListResponseDTO getInventoryStatusList(@RequestBody TCMInventoryStatusListRequestDTO request) {
        TCMInventoryStatusListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmInventoryStatus1007"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = TCMCodeMaintenanceService.getInventoryStatusList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new TCMInventoryStatusListResponseDTO();
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/tcm/cm/inventoryStatus/createInventoryStatus", method = RequestMethod.PUT)
    public TCMInventoryStatusResponseDTO createInventoryStatus(@RequestBody TCMInventoryStatusDTO request) {
        TCMInventoryStatusResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmInventoryStatus1007"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = TCMCodeMaintenanceService.createInventoryStatus(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new TCMInventoryStatusResponseDTO();
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/tcm/cm/inventoryStatus/updateInventoryStatus", method = RequestMethod.PUT)
    public TCMInventoryStatusResponseDTO updateInventoryStatus(@RequestBody TCMInventoryStatusDTO request) {
        TCMInventoryStatusResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmInventoryStatus1007"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = TCMCodeMaintenanceService.updateInventoryStatus(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new TCMInventoryStatusResponseDTO();
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/tcm/cm/inventoryStatus/activateOrDeactivateInventoryStatus", method = RequestMethod.PUT)
    public TCMInventoryStatusResponseDTO activateOrDeactivateInventoryStatus(@RequestBody TCMInventoryStatusDTO request) {
        TCMInventoryStatusResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmInventoryStatus1007"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = TCMCodeMaintenanceService.activateOrDeactivateInventoryStatus(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new TCMInventoryStatusResponseDTO();
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }
}
