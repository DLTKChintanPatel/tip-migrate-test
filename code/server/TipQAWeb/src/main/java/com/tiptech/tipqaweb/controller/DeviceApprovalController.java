package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.ItemApprovalRequest;
import com.tiptech.tipqadatamodel.dto.ItemApprovalResponse;
import com.tiptech.tipqaweb.service.ItemApprovalService;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
 
@RestController
public class DeviceApprovalController {
  
    @Autowired
    ItemApprovalService itemApprovalService;

    @RequestMapping("/integration/DeviceApproval")
    public List<ItemApprovalResponse> itemApproval(@RequestParam(value="itemApprovalRequest") ItemApprovalRequest itemApprovalRequest) {
        List<ItemApprovalResponse> itemApprovalResponse = itemApprovalService.getItemApprovals(itemApprovalRequest);
        return itemApprovalResponse;
    }
   
}
