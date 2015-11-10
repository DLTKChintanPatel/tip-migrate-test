package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.ItemApprovalDAO;
import com.tiptech.tipqadatamodel.dto.ItemApprovalRequest;
import com.tiptech.tipqadatamodel.dto.ItemApprovalResponse;
import com.tiptech.tipqadatamodel.dto.WorkOrderCompleteRequest;
import com.tiptech.tipqadatamodel.dto.WorkOrderCompleteResponse;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class WorkOrderCompleteService {
    
    //@Autowired
    //private WorkOrderCompleteDAO workOrderCompleteDAO ;

    public WorkOrderCompleteResponse calculateWorkOrderComplete(WorkOrderCompleteRequest workOrderCompleteRequest) {
        WorkOrderCompleteResponse workOrderCompleteResponse = new WorkOrderCompleteResponse ();
        workOrderCompleteResponse.setCanClose("N");
        workOrderCompleteResponse.getResults().add("Reason 01");
        workOrderCompleteResponse.getResults().add("Reason 02");
        return workOrderCompleteResponse;
    }
    
}
