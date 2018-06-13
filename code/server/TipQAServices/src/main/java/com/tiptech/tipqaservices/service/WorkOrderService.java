/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GSerialAssignDAO;
import com.tiptech.tipqadatamodel.dao.SnProcDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.domain.GWorkOrderType;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationsListResponseDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.GetGSerialAssignRecordsRequestDTO;
import com.tiptech.tipqaservices.dto.GetGSerialAssignRecordsResponseDTO;
import com.tiptech.tipqaservices.dto.WorkOrderHasRepairRequestDTO;
import com.tiptech.tipqaservices.dto.WorkOrderHasRepairResponseDTO;
import com.tiptech.tipqaservices.dto.WorkOrderOperationRequestDTO;
import com.tiptech.tipqaservices.dto.WorkOrderRequestDTO;
import com.tiptech.tipqaservices.dto.WorkOrderResponseDTO;
import com.tiptech.tipqaservices.dto.WorkOrderSerialsResponseDTO;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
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
    
    @Autowired
    private WorkOrderDAO workOrderDAO;  
    
    @Autowired
    private GSerialAssignDAO gSerialAssignDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;   
    
    @Autowired
    private UserInfo userInfo;  
    
    final static Logger logger = LogManager.getLogger(WorkOrderService.class);
    
    public WorkOrderSerialsResponseDTO getWOSerials(String workOrder, String business){
        List<String> woSerials = snProcDAO.getSnTransCurr(workOrder, business);
        WorkOrderSerialsResponseDTO resp = new WorkOrderSerialsResponseDTO();
        resp.setSerialnum(woSerials);
        return resp; 
    }
    
    public WorkOrderHasRepairResponseDTO getWOHasRepairOrder(WorkOrderHasRepairRequestDTO request) {
        if(isNull(request)){
            throw new IllegalArgumentException(objToString(request, WorkOrderHasRepairRequestDTO.class));
        }
        WorkOrderHasRepairResponseDTO response = new WorkOrderHasRepairResponseDTO();
        GWorkOrders gWorkOrder = workOrderDAO.getGWorkOrder(request.getOrderNum(), request.getBusinessUnit()); 
        if(isNull(gWorkOrder)) {
            response.setHasRepairOrder(Boolean.FALSE);
            response.setMessage("Work Order was not found in TIPQA.");
        } else {
            response.setHasRepairOrder(!StringHelper.isNullorEmpty(gWorkOrder.getRepairNumber()));                    
        }
        return response;
    }    
    
    public WorkOrderOperationsListResponseDTO getWorkOrderOperationsList(WorkOrderOperationRequestDTO request){
        WorkOrderOperationsListResponseDTO response = new WorkOrderOperationsListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        response = workOrderDAO.getWorkOrderOperationsList(request.getWorkOrder(), userInfo.getBusinessUnit(), businessUnitList, request.getRouteRev(), request.getAllowQueryLbu().equals("T"));
        return response;
        
    }
    
    public GetGSerialAssignRecordsResponseDTO getGSerialAssignRecords(GetGSerialAssignRecordsRequestDTO request){
        GetGSerialAssignRecordsResponseDTO response = new GetGSerialAssignRecordsResponseDTO();
        
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());

        List<GSerialAssign> gSerialAssignList = gSerialAssignDAO.getGSerialAssignRecords(request.getWorkOrder(), businessUnitList);
        List<String> gSerialUnassigned = gSerialAssignDAO.getGSerailUnassigned(request.getWorkOrder(), request.getBusinessUnit(),request.getOperation(), request.getStepOrder(), request.getSubStepOrder(), request.getControlMfg());

        boolean serializedWorkOrder = (!gSerialAssignList.isEmpty() || !gSerialUnassigned.isEmpty());
        
        response.setSerializedWorkOrder(serializedWorkOrder);
        response.setgSerialAssignList(gSerialAssignList);
        response.setgSerialUnassigned(gSerialUnassigned);
        return response;
        
    }
    
    public WorkOrderResponseDTO getWorkOrder(WorkOrderRequestDTO request) {
        WorkOrderResponseDTO response = new WorkOrderResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        
        GWorkOrders workOrder = workOrderDAO.getGWorkOrder(request.getWorkOrder(), businessUnits);
        if (!isNull( workOrder )) {
            response.setWorkOrder(workOrder);
            GWorkOrderType woType = workOrderDAO.getGWorkOrderType(workOrder.getWorkOrderType(), workOrder.getBusinessUnit());
            if (!isNull( workOrder )) {
                response.setWorkOrderType(woType);
            }                    
        }        

        return response;
    }    
}
