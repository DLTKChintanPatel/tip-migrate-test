/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service.utils;

import com.tiptech.tipqadatamodel.dao.NonconformanceClosureDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.IpRecord;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.service.InspectionService;
import com.tiptech.tipqaservices.service.SnProcService;
import java.math.BigDecimal;
import java.math.BigInteger;
import java.util.Date;
import java.util.List;
import static java.util.Objects.isNull;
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
    
    @Autowired
    private NonconformanceClosureDAO nonconformanceClosureDAO;
    
    @Autowired
    private SnProcService snProcService;
    
    @Autowired
    private DateUtils dateUtils;  
    
    @Autowired
    private InspectionService inspectionService;

    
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

        
            workOrderDAO.saveGWorkOrderOperationSteps(gWorkOrderOperationSteps);
        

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
    
    public void updateWOAndWOOperationStepRecordsForNonSerializedIP(String businessUnit, String masterBusinessUnit, Long ncsn,IpRecord ipInspection, String loginId)throws Exception{   
        List<Object[]> queryResponse = nonconformanceClosureDAO.getNcClsNonserialDisp(businessUnit, masterBusinessUnit, ncsn);
        
        if (queryResponse.isEmpty()){
            return;
        }
        
        long accept = 0;
        long reject = 0;
        long scrap = 0;
        long destroy = 0;
        
        for (Object[] row : queryResponse){
            if (isNull(row[1])) {;
                logger.debug("MRP Disposition code is null for this ipInspection :"+ ipInspection);
                return;
            }
            long physicalQtyInNcClosure = ((isNull(row[0])) ? 0L: ((BigDecimal)row[0]).longValueExact());
            String mrpDispositionCode = (String) row[1];
            switch(mrpDispositionCode) {
                case "A":
                    accept +=physicalQtyInNcClosure;
                    break;
                case "R":
                    reject +=physicalQtyInNcClosure;
                    break;
                case "S":
                    scrap +=physicalQtyInNcClosure;
                    break;
                case "D":
                    destroy +=physicalQtyInNcClosure;
                    break;
                default:
                    logger.debug("UnSupported MRP Disposition code for this ipInspection :"+ ipInspection);
                    break;
            }
        }
        
        BigDecimal acceptQty = new BigDecimal(BigInteger.ZERO);
        BigDecimal rejectQty = new BigDecimal(BigInteger.ZERO);
//        for(Object[] serial : queryResponse){
                boolean isPass = false;
                boolean isAcceptOrScrap = false;
                
                if(accept > 0){
                    isPass = true;
                    isAcceptOrScrap = true;
                }
                else if(scrap > 0){
                    isPass = false;
                    isAcceptOrScrap = true;
                }
                
                if(isAcceptOrScrap){
                    BigDecimal inspectionQtyToAcceptOrScrap = snProcService.quantityToAddOrRemoveAsAccepedOrScrap(
                        ipInspection.getWorkOrder(), 
                        ipInspection.getOperationCode(), 
                        ((ipInspection.getStepOrder() != null) ? ipInspection.getStepOrder(): 0), 
                        ((ipInspection.getStepOrderSub() != null) ? ipInspection.getStepOrderSub(): 0), 
                        null, 
                        businessUnit, 
                       isPass);
                    BigDecimal acceptedQty = new BigDecimal(accept);
                    BigDecimal scrapedQty = new BigDecimal(scrap);
                    
                    if(isPass){
                        if(BigDecimal.ONE.equals(inspectionQtyToAcceptOrScrap)){
                            acceptQty = acceptQty.add(acceptedQty);
                        }

                    }else{
                         if(BigDecimal.ONE.equals(inspectionQtyToAcceptOrScrap)){
                            rejectQty = rejectQty.add(scrapedQty);
                        }
                    }
                    
                    Date currentDBDate = dateUtils.getCurrentDBDate();
                    updateWOAndWOOperationStepRecordsForNC(
                        ipInspection.getWorkOrder(), 
                        businessUnit, 
                        ipInspection.getOperationCode(), 
                        ((ipInspection.getStepOrder() != null) ? Math.toIntExact(ipInspection.getStepOrder()): 0), 
                        ((ipInspection.getStepOrderSub() != null) ? Math.toIntExact(ipInspection.getStepOrderSub()): 0),
                        acceptQty,
                        rejectQty,
                        loginId,
                        currentDBDate);
                }
    }
}
