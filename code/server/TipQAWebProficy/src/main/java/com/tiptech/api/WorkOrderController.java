/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.api;

import com.tiptech.tipqadatamodel.dto.WorkOrderCompleteRequest;
import com.tiptech.tipqadatamodel.dto.WorkOrderCompleteResponse;
import com.tiptech.tipqaservices.service.WorkOrderCompleteService;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.stereotype.Controller;
 
@Controller(value = "WorkOrderController")
public class WorkOrderController {
  
    @Autowired
    WorkOrderCompleteService workOrderCompleteService;

    final static Logger logger = LogManager.getLogger(WorkOrderController.class);
    
    public WorkOrderController() {
    }
    
    @RequestMapping(value = "/integration/WOComplete", method = RequestMethod.PUT)
    public @ResponseBody WorkOrderCompleteResponse workOrder(@RequestBody WorkOrderCompleteRequest req) {
        WorkOrderCompleteResponse resp = new WorkOrderCompleteResponse(); 
        try {
            resp = workOrderCompleteService.calculateWorkOrderComplete(req);
        } catch (Exception e) {
            e.printStackTrace();
            logger.error("Exception occured during WO Complete verification", e);
            
            StringBuffer sb = new StringBuffer(128);
            sb.append("Error with Work Order Complete check.  Please check the server logs. Error message: ");
            sb.append(e.getMessage() == null ? "Null Pointer Error" : e.getMessage());
            sb.append(".  businessUnit=");
            sb.append(req.getBusinessUnit());
            sb.append(", orderNum=");
            sb.append(req.getOrderNum());
            List<String> resultList = new ArrayList();
            resultList.add(sb.toString());
            resp.setResults(resultList);
            resp.setCanClose("N");
        }
        return resp;
    }
   
}