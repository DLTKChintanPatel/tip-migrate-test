// LINT_TAG CDB54D15F8DFDD238563096F1F3A8B90462DD5E3299B50BB229B2078A6DF97CF
package com.tiptech.tipqaweb.controller.codemaintenance;

import com.tiptech.tipqadatamodel.dto.AllocationStatusReasonCodeListDTO;
import com.tiptech.tipqadatamodel.dto.TCMAllocationStatusDTO;
import com.tiptech.tipqadatamodel.dto.TCMAllocationStatusListResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.TCMAllocationStatusListRequestDTO;
import com.tiptech.tipqaservices.dto.TCMAllocationStatusResponseDTO;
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

@RestController(value = "TCMAllocationStatusController")
public class TCMAllocationStatusController {
    
    final static Logger logger = LogManager.getLogger(TCMAllocationStatusController.class);
    
    @Autowired
    private TCMCodeMaintenanceService TCMCodeMaintenanceService;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "/tcm/cm/allocationStatus/getStatusList", method = RequestMethod.PUT)
    public TCMAllocationStatusListResponseDTO getAllocationStatusList(@RequestBody TCMAllocationStatusListRequestDTO request) {
        TCMAllocationStatusListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmAllocationStatus1007", "TCMfrmMaterialAllocation998", "TCMfrmTransactionOut998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = TCMCodeMaintenanceService.getAllocationStatusList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new TCMAllocationStatusListResponseDTO();
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/tcm/cm/allocationStatus/createAllocationStatus", method = RequestMethod.PUT)
    public TCMAllocationStatusResponseDTO createAllocationStatus(@RequestBody TCMAllocationStatusDTO request) {
        TCMAllocationStatusResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmAllocationStatus1007"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = TCMCodeMaintenanceService.createAllocationStatus(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new TCMAllocationStatusResponseDTO();
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/tcm/cm/allocationStatus/updateAllocationStatus", method = RequestMethod.PUT)
    public TCMAllocationStatusResponseDTO updateAllocationStatus(@RequestBody TCMAllocationStatusDTO request) {
         TCMAllocationStatusResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmAllocationStatus1007"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = TCMCodeMaintenanceService.updateAllocationStatus(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new  TCMAllocationStatusResponseDTO();
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/tcm/cm/allocationStatus/activateOrDeactivateAllocationStatus", method = RequestMethod.PUT)
    public TCMAllocationStatusResponseDTO activateOrDeactivateAllocationStatus(@RequestBody TCMAllocationStatusDTO request) {
        TCMAllocationStatusResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmAllocationStatus1007"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = TCMCodeMaintenanceService.activateOrDeactivateAllocationStatus(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new TCMAllocationStatusResponseDTO();
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/tcm/cm/allocationStatus/saveOrUpdateReasonCode", method = RequestMethod.PUT)
    public AllocationStatusReasonCodeListDTO saveOrUpdateReasonCode(@RequestBody AllocationStatusReasonCodeListDTO request) {
        AllocationStatusReasonCodeListDTO response = null;
        try {
            response = TCMCodeMaintenanceService.saveOrUpdateReasonCode(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new  AllocationStatusReasonCodeListDTO();
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }
}
