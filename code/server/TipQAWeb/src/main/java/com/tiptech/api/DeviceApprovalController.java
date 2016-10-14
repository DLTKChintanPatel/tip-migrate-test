package com.tiptech.api;

import com.tiptech.tipqadatamodel.dto.ItemApprovalRequest;
import com.tiptech.tipqadatamodel.dto.ItemApprovalResponse;
import com.tiptech.tipqaservices.service.ItemApprovalService;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.stereotype.Controller;

@Controller(value = "DeviceApprovalController")
public class DeviceApprovalController {

    @Autowired
    ItemApprovalService itemApprovalService;

    public DeviceApprovalController() {
    }

    @RequestMapping(value = "/integration/DeviceApproval", method = RequestMethod.PUT)
    public @ResponseBody List<ItemApprovalResponse> itemApproval(@RequestBody ItemApprovalRequest req) {
        List<ItemApprovalResponse> resp = itemApprovalService.getItemApprovals(req);
        return resp;
    }
}
