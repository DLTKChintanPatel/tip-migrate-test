// LINT_TAG AF8C0CBF35E20BB04B1C4D9DF25462FB397A329A3477BACE27963346BB3248D8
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
import org.springframework.stereotype.Controller;

@Controller(value = "WOStatusController")
public class WOStatusController {

    final static Logger logger = LogManager.getLogger(WOStatusController.class);

    @Autowired
    private WOStatusService woStatusService;
    
    @Autowired
    private WorkOrderService workOrderService;

    @RequestMapping(value = "/getWOStatus", method = RequestMethod.PUT)
    public WOStatusResponseDTO getWOStatus(@RequestBody WOStatusRequestDTO request) {
        WOStatusResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = woStatusService.getWOStatus(request);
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
