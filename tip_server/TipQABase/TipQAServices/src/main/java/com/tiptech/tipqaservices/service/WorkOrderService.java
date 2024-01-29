/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.SnProcDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.dto.SerialNcEntryDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.WorkOrderHasRepairRequestDTO;
import com.tiptech.tipqaservices.dto.WorkOrderHasRepairResponseDTO;
import com.tiptech.tipqaservices.dto.WorkOrderSerialsResponseDTO;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import static java.util.Objects.isNull;
import java.util.stream.Collectors;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service(value = "WorkOrderService")
@Scope("singleton")
public class WorkOrderService {
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private NonconformanceDAO nonconformanceDAO;
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private SnProcDAO snProcDAO;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private UtilDAO utilDAO;
    
    @Autowired
    private WorkOrderDAO workOrderDAO;    
    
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
    
    private void addCount(GWorkOrderOperationSteps step, List<SerialNcEntryDTO> slist) {
        // any nc?
        List<SerialNcEntryDTO> ncs = slist.stream().filter( item -> item.getNcsn() != null && item.getNcsn() > 0).collect(Collectors.toList());
        
        if ( ncs.isEmpty() ) {
            // no nc present, assume all is good
            step.setQtyAccepted(step.getQtyAccepted().add(BigDecimal.ONE));
        } else {
            // all closed?
            List<SerialNcEntryDTO> notCls = ncs.stream().filter( item -> !"CLS".equals(item.getNcStatus())).collect(Collectors.toList());
            if (notCls.size() > 0) {
                // some NC is not closed yet
                step.setQtyNcr(step.getQtyNcr().add(BigDecimal.ONE));
            } else {
                // all NC are closed
                SerialNcEntryDTO last = ncs.get(ncs.size() - 1);
                if ("A".equalsIgnoreCase(last.getDisposition())) {
                    step.setQtyAccepted(step.getQtyAccepted().add(BigDecimal.ONE));
                } else if ("S".equalsIgnoreCase(last.getDisposition())) {
                    step.setQtyScrap(step.getQtyScrap().add(BigDecimal.ONE));
                } else {
                    // Not a recognized disposition, add to ncr
                    step.setQtyNcr(step.getQtyNcr().add(BigDecimal.ONE));
                }    
            }
        }
    }
    
    @Transactional
    public void updateWorkOrderOperationStepCounts(String busUnit, String workOrder, String opCode, Long stepOrder, Long stepOrderSub) {
        Session session = sessionFactory.getCurrentSession();
        
        GWorkOrderOperationSteps step = workOrderDAO.getWorkOrderOperationStep(session, busUnit, workOrder, opCode, stepOrder, stepOrderSub);
        BigDecimal qtyNcrOrig = step.getQtyNcr();
        BigDecimal qtyAcceptOrig = step.getQtyAccepted();
        BigDecimal qtyScrapOrig = step.getQtyScrap();
        
        List<SerialNcEntryDTO> slist = nonconformanceDAO.getSerialNcEntries(session, busUnit, workOrder, opCode, step.getStepOrder(), step.getStepOrderSub());
        if (!slist.isEmpty()) {
            step.setQtyNcr(BigDecimal.ZERO);
            step.setQtyAccepted(BigDecimal.ZERO);
            step.setQtyScrap(BigDecimal.ZERO);
            
            List<String> serials = new ArrayList<>();
            slist.stream().map( m -> m.getSerialNumber()).forEach(e -> {
                if (StringUtils.isNotEmpty(e) && !serials.contains(e)) {
                    serials.add(e);
                }
            });

            for (String serial : serials) {
                List<SerialNcEntryDTO> s = slist.stream().filter(e -> serial.equals(e.getSerialNumber())).collect(Collectors.toList());
                this.addCount(step, s);
            }
            
        }
        // show updated if we changed values
        if (!Objects.equals(qtyNcrOrig, step.getQtyNcr()) ||
                !Objects.equals(qtyAcceptOrig, step.getQtyAccepted()) ||
                !Objects.equals(qtyScrapOrig, step.getQtyScrap()) ) {
            step.setWhoModifiedStep(userInfo.getLoginId());
            step.setDateModifiedStep(utilDAO.getDBCurrentDate(session));
        }
        // save occurs automatically
    }
}
