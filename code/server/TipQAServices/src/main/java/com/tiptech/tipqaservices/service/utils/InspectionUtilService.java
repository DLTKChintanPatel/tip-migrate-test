/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service.utils;

import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.math.BigDecimal;
import java.util.Date;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "InspectionUtilService")
@Scope("singleton")
public class InspectionUtilService {
    
    final static Logger logger = LogManager.getLogger(InspectionUtilService.class);
    @Autowired
    WorkOrderDAO workOrderDAO;

    
    public void updateWOAndWOOperationStepRecords(
            String workOrder,
            String businessUnit,
            String masterBusinessUnit, 
            String operationCode, 
            int stepOrder, 
            int subStepOrder, 
            boolean updateQty,
            BigDecimal inspectionQty, String whoModified, Date modifiedDate) throws Exception {
        
        if (StringHelper.isNullorEmpty(workOrder)
                || StringHelper.isNullorEmpty(businessUnit)
                || StringHelper.isNullorEmpty(operationCode)
                || stepOrder == 0
                || subStepOrder == 0) {
            logger.debug("Unable to update WO And WOOperationStep records due to insufficient inputs.");
            return;
        }

        GWorkOrders gWorkOrders = workOrderDAO.getGWorkOrder(workOrder, businessUnit);
        if(gWorkOrders != null){
            GWorkOrderOperationSteps gWorkOrderOperationSteps = workOrderDAO.getGWorkOrderOperationStep(workOrder, operationCode, Integer.toString(stepOrder), Integer.toString(subStepOrder),businessUnit, "");
            if(gWorkOrderOperationSteps != null){
                if("REL".equals(gWorkOrders.getWorkOrderStatus())){
                    gWorkOrders.setWorkOrderStatus("WIP");
                    workOrderDAO.saveGWorkOrders(gWorkOrders);
                }
                gWorkOrderOperationSteps.setDateModifiedStep(modifiedDate);
                gWorkOrderOperationSteps.setWhoModifiedStep(whoModified);
                updateQtyAndStatusInWOOperationSteps(updateQty, inspectionQty, gWorkOrders.getOrderQty(), gWorkOrderOperationSteps);
            }
        }
    }
    
    private void updateQtyAndStatusInWOOperationSteps(
            boolean updateQty, 
            BigDecimal inspQty, 
            BigDecimal orderQty, 
            GWorkOrderOperationSteps gWorkOrderOperationSteps) {
        
//        if (updateQty) {
            BigDecimal qtyInspected = ((inspQty != null) ? inspQty : BigDecimal.ZERO);
            if (gWorkOrderOperationSteps.getQtyAccepted() != null) {
                gWorkOrderOperationSteps.setQtyAccepted(gWorkOrderOperationSteps.getQtyAccepted().add(qtyInspected));
            } else {
                gWorkOrderOperationSteps.setQtyAccepted(qtyInspected);
            }
//        }
        boolean isStatusUpdated = false;
        String newStatus = getNewOperationStatus(gWorkOrderOperationSteps, orderQty);
        if (!newStatus.equals(gWorkOrderOperationSteps.getOperationStatus())) {
            gWorkOrderOperationSteps.setOperationStatus(newStatus);
            isStatusUpdated = true;
        }

        
        workOrderDAO.saveGWorkOrderOperationSteps(gWorkOrderOperationSteps);
        

    }
    
    private static String getNewOperationStatus(GWorkOrderOperationSteps operationStep, BigDecimal orderQty) {
        String response = "S";
        
        BigDecimal qtyAcceptedAndQtyScrappedCount;
        if (operationStep.getQtyAccepted() == null) {
            qtyAcceptedAndQtyScrappedCount = operationStep.getQtyScrap();
        } else if (operationStep.getQtyScrap() == null){
            qtyAcceptedAndQtyScrappedCount = operationStep.getQtyAccepted();
        } else {
            qtyAcceptedAndQtyScrappedCount = operationStep.getQtyAccepted().add(operationStep.getQtyScrap());
        }
        
        if(("T".equals(operationStep.getOpControlManufacturing()) && 
                (orderQty != null && operationStep.getQtyMfg() != null && orderQty.compareTo(operationStep.getQtyMfg()) == 0) && 
                "F".equals(operationStep.getOpControlInspection()))) {
            response = "C";
        } else if("F".equals(operationStep.getOpControlManufacturing()) && 
                (orderQty != null && qtyAcceptedAndQtyScrappedCount != null && orderQty.compareTo(qtyAcceptedAndQtyScrappedCount) == 0) && 
                "T".equals(operationStep.getOpControlInspection())){
            response = "C";
        } else if("T".equals(operationStep.getOpControlManufacturing()) && 
                (orderQty != null && operationStep.getQtyMfg() != null && orderQty.compareTo(operationStep.getQtyMfg()) == 0) &&
                "T".equals(operationStep.getOpControlInspection()) && 
               (qtyAcceptedAndQtyScrappedCount != null && orderQty.compareTo(qtyAcceptedAndQtyScrappedCount) == 0)){
            response = "C";
        }
        return response;
    }
    
    public void updateWOAndWOOperationStepRecordsForNC(
            String workOrder,
            String businessUnit,
            String operationCode, 
            int stepOrder, 
            int subStepOrder, 
            BigDecimal inspectionQty, BigDecimal rejectQuantity, String whoModified, Date modifiedDate) throws Exception {
        
        if (StringHelper.isNullorEmpty(workOrder)
                || StringHelper.isNullorEmpty(businessUnit)
                || StringHelper.isNullorEmpty(operationCode)
                || stepOrder == 0
                || subStepOrder == 0) {
            logger.debug("Unable to update WO And WOOperationStep records due to insufficient inputs.");
            return;
        }

        GWorkOrders gWorkOrders = workOrderDAO.getGWorkOrder(workOrder, businessUnit);
        if(gWorkOrders != null){
            GWorkOrderOperationSteps gWorkOrderOperationSteps = workOrderDAO.getGWorkOrderOperationStep(workOrder, operationCode, Integer.toString(stepOrder), Integer.toString(subStepOrder),businessUnit, "");
            if(gWorkOrderOperationSteps != null){
                if("REL".equals(gWorkOrders.getWorkOrderStatus())){
                    gWorkOrders.setWorkOrderStatus("WIP");
                    workOrderDAO.saveGWorkOrders(gWorkOrders);
                }
                gWorkOrderOperationSteps.setDateModifiedStep(modifiedDate);
                gWorkOrderOperationSteps.setWhoModifiedStep(whoModified);
                updateQtyAndStatusInWOOperationStepsForNC(inspectionQty, rejectQuantity, gWorkOrders.getOrderQty(), gWorkOrderOperationSteps);
            }
        }
    }
    
    private void updateQtyAndStatusInWOOperationStepsForNC(
            BigDecimal inspQty, 
            BigDecimal rejectQty,
            BigDecimal orderQty, 
            GWorkOrderOperationSteps gWorkOrderOperationSteps) {
        
//        if (updateQty) {
            BigDecimal qtyInspected = ((inspQty != null) ? inspQty : BigDecimal.ZERO);
            BigDecimal qtyRejected = ((rejectQty != null) ? rejectQty : BigDecimal.ZERO);
            if (gWorkOrderOperationSteps.getQtyAccepted() != null) {
                gWorkOrderOperationSteps.setQtyAccepted(gWorkOrderOperationSteps.getQtyAccepted().add(qtyInspected));
            } else {
                gWorkOrderOperationSteps.setQtyAccepted(qtyInspected);
            }
            if (gWorkOrderOperationSteps.getQtyScrap() != null) {
                gWorkOrderOperationSteps.setQtyScrap(gWorkOrderOperationSteps.getQtyScrap().add(qtyRejected));
            } else {
                gWorkOrderOperationSteps.setQtyScrap(qtyRejected);
            }
//        }
        boolean isStatusUpdated = false;
        String newStatus = getNewOperationStatusForNC(gWorkOrderOperationSteps, orderQty);
        if (!newStatus.equals(gWorkOrderOperationSteps.getOperationStatus())) {
            gWorkOrderOperationSteps.setOperationStatus(newStatus);
            isStatusUpdated = true;
        }

        if (isStatusUpdated) {
            workOrderDAO.saveGWorkOrderOperationSteps(gWorkOrderOperationSteps);
        }

    }
    
    private static String getNewOperationStatusForNC(GWorkOrderOperationSteps operationStep, BigDecimal orderQty) {
        String response = "S";
        
        BigDecimal qtyAcceptedAndQtyScrappedCount;
        if (operationStep.getQtyAccepted() == null) {
            qtyAcceptedAndQtyScrappedCount = operationStep.getQtyScrap();
        } else if (operationStep.getQtyScrap() == null){
            qtyAcceptedAndQtyScrappedCount = operationStep.getQtyAccepted();
        } else {
            qtyAcceptedAndQtyScrappedCount = operationStep.getQtyAccepted().add(operationStep.getQtyScrap());
        }
        
        if(("T".equals(operationStep.getOpControlManufacturing()) && 
                (orderQty != null && operationStep.getQtyMfg() != null && orderQty.compareTo(operationStep.getQtyMfg()) == 0) && 
                "F".equals(operationStep.getOpControlInspection()))) {
            response = "C";
        } else if("F".equals(operationStep.getOpControlManufacturing()) && 
                (orderQty != null && qtyAcceptedAndQtyScrappedCount != null && orderQty.compareTo(qtyAcceptedAndQtyScrappedCount) == 0) && 
                "T".equals(operationStep.getOpControlInspection())){
            response = "C";
        } else if("T".equals(operationStep.getOpControlManufacturing()) && 
                (orderQty != null && operationStep.getQtyMfg() != null && orderQty.compareTo(operationStep.getQtyMfg()) == 0) &&
                "T".equals(operationStep.getOpControlInspection()) && 
               (qtyAcceptedAndQtyScrappedCount != null && orderQty.compareTo(qtyAcceptedAndQtyScrappedCount) == 0)){
            response = "C";
        }
        return response;
    }
}
