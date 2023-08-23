// LINT_TAG AC66EA2A70C152C375EC22BC1DB493C6EB6E46264DFA08FBF201065E34EF8A3B
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.WOStatusRequestDTO;
import com.tiptech.tipqaservices.dto.WOStatusResponseDTO;
import com.tiptech.tipqaservices.dto.WorkOrderHasRepairRequestDTO;
import com.tiptech.tipqaservices.dto.WorkOrderHasRepairResponseDTO;
import com.tiptech.tipqaservices.service.WOStatusService;
import com.tiptech.tipqaservices.service.WorkOrderService;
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

@RestController(value = "WOStatusController")
public class WOStatusController {

    final static Logger logger = LogManager.getLogger(WOStatusController.class);

    @Autowired
    private WOStatusService woStatusService;
    
    @Autowired
    private WorkOrderService workOrderService;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "/getWOStatus", method = RequestMethod.PUT)
    public WOStatusResponseDTO getWOStatus(@RequestBody WOStatusRequestDTO request) {
        WOStatusResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmSfeProcess822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = woStatusService.getWOStatus(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new WOStatusResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;

    }
    
    /**
     * This request determines if the work order has an associated repair order number.
     * Response is true if it does. 
     */
    @RequestMapping(value = "/workorder/hasRepairOrder", method = RequestMethod.PUT)
    public WorkOrderHasRepairResponseDTO getWOHasRepairOrder(@RequestBody WorkOrderHasRepairRequestDTO request) {
        WorkOrderHasRepairResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (request != null && request.validate()) {
            response = workOrderService.getWOHasRepairOrder(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new WorkOrderHasRepairResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;

    }
}
