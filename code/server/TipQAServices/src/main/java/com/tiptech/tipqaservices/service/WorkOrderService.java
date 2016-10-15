/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dao.SnProcDAO;
import com.tiptech.tipqaservices.dto.WorkOrderSerialsResponseDTO;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "WorkOrderService")
@Scope("singleton")
public class WorkOrderService {
    
    @Autowired
    private SnProcDAO snProcDAO;
    
    final static Logger logger = LogManager.getLogger(WorkOrderService.class);
    
    public WorkOrderSerialsResponseDTO getWOSerials(String workOrder, String business){
        List<String> woSerials = snProcDAO.getSnTransCurr(workOrder, business);
        WorkOrderSerialsResponseDTO resp = new WorkOrderSerialsResponseDTO();
        resp.setSerialnum(woSerials);
        return resp; 
    }
}
