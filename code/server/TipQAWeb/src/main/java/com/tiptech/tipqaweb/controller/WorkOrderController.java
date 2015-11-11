/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.ItemApprovalRequest;
import com.tiptech.tipqadatamodel.dto.ItemApprovalResponse;
import com.tiptech.tipqadatamodel.dto.WorkOrderCompleteRequest;
import com.tiptech.tipqadatamodel.dto.WorkOrderCompleteResponse;
import com.tiptech.tipqaweb.service.ItemApprovalService;
import com.tiptech.tipqaweb.service.WorkOrderCompleteService;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.stereotype.Controller;
 
@Controller
public class WorkOrderController {
  
    @Autowired
    WorkOrderCompleteService workOrderCompleteService;

    public WorkOrderController() {
    }
    
    @RequestMapping(value = "/integration/WOComplete", method = RequestMethod.PUT)
    public @ResponseBody WorkOrderCompleteResponse workOrder(@RequestBody WorkOrderCompleteRequest req) {
        WorkOrderCompleteResponse resp = workOrderCompleteService.calculateWorkOrderComplete(req);
        return resp;
    }
   
}