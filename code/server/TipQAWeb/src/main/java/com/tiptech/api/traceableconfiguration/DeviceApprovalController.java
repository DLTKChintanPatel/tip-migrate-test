// LINT_TAG EC18B703110E8C0313181074D619A6C295BC676AC61FDF6FCBE7996F2EE3D823
package com.tiptech.api.traceableconfiguration;

import com.tiptech.tipqadatamodel.dto.ItemApprovalRequest;
import com.tiptech.tipqadatamodel.dto.ItemApprovalResponse;
import com.tiptech.tipqaservices.service.DeviceApprovalService;
import com.tiptech.tipqaservices.service.ItemApprovalService;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;


@RestController(value = "DeviceApprovalController")
public class DeviceApprovalController {
    
    final static Logger logger = LogManager.getLogger(DeviceApprovalController.class);


    @Autowired
    ItemApprovalService itemApprovalService;
    
    @Autowired
    DeviceApprovalService deviceApprovalService;

    public DeviceApprovalController() {
    }

    @RequestMapping(value = "/api/integration/DeviceApproval", method = RequestMethod.PUT)
    public @ResponseBody List<ItemApprovalResponse> itemApproval(@RequestBody ItemApprovalRequest req) {
        List<ItemApprovalResponse> resp = itemApprovalService.getItemApprovals(req);
        return resp;
    }
 
}
