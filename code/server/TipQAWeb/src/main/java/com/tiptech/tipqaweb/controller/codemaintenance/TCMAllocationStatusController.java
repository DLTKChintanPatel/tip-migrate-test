// LINT_TAG CDB54D15F8DFDD238563096F1F3A8B90462DD5E3299B50BB229B2078A6DF97CF
package com.tiptech.tipqaweb.controller.codemaintenance;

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

@RestController(value = "TCMAllocationStatusController")
public class TCMAllocationStatusController {
    
    final static Logger logger = LogManager.getLogger(TCMAllocationStatusController.class);
    
    @Autowired
    private TCMCodeMaintenanceService TCMCodeMaintenanceService;

    @RequestMapping(value = "/tcm/cm/allocationStatus/getStatusList", method = RequestMethod.PUT)
    public TCMAllocationStatusListResponseDTO getAllocationStatusList(@RequestBody TCMAllocationStatusListRequestDTO request) {
        TCMAllocationStatusListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = TCMCodeMaintenanceService.getAllocationStatusList(request);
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
        try {
            if (request != null && request.validate()) {
                response = TCMCodeMaintenanceService.createAllocationStatus(request);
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
        try {
            if (request != null && request.validate()) {
                response = TCMCodeMaintenanceService.updateAllocationStatus(request);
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
        try {
            if (request != null && request.validate()) {
                response = TCMCodeMaintenanceService.activateOrDeactivateAllocationStatus(request);
            }
        } catch (Exception e) {
            response = new TCMAllocationStatusResponseDTO();
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }
}
