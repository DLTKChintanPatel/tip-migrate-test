// LINT_TAG CC9AFF699095C68B78685C0CA419090CAC99FE7E3E25FE2D990370FDE83535C2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.api.sfe;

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
import org.springframework.web.bind.annotation.RestController;

 
@RestController(value = "WorkOrderController")
public class WorkOrderController {
  
    @Autowired
    WorkOrderCompleteService workOrderCompleteService;

    final static Logger logger = LogManager.getLogger(WorkOrderController.class);
    
    
    @RequestMapping(value = "/api/integration/WOComplete", method = RequestMethod.PUT)
    public @ResponseBody WorkOrderCompleteResponse workOrder(@RequestBody WorkOrderCompleteRequest req) {
        WorkOrderCompleteResponse resp = new WorkOrderCompleteResponse(); 
        try {
            resp = workOrderCompleteService.calculateWorkOrderComplete(req);
        } catch (Exception e) {
            logger.error("Exception occured during WO Complete verification", e);
            
            StringBuilder sb = new StringBuilder(128);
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