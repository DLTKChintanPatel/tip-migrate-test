package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.SnSetupDAO;
import com.tiptech.tipqadatamodel.dao.TransactionDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.IpRecord;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.dto.WorkOrderCompleteRequest;
import com.tiptech.tipqadatamodel.dto.WorkOrderCompleteResponse;
import java.math.BigDecimal;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class WorkOrderCompleteService {

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private WorkOrderDAO workOrderDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private InspectionDAO inspectionDAO;

    @Autowired
    TransactionDAO transactionDAO;
    
    @Autowired
    private SnSetupDAO snSetupDAO;
    
    private static final String TRUE_FLAG = "T";

    final static Logger logger = LogManager.getLogger(WorkOrderCompleteService.class);
    
    public WorkOrderCompleteResponse calculateWorkOrderComplete(WorkOrderCompleteRequest workOrderCompleteRequest) {
        
        String defaultScrapOperation = new String();
        Long routeRev = 0L;
        BigDecimal orderQty = new BigDecimal(0L);
        GBusinessUnit gBusinessUnit = null;
        GItemMaster gItemMaster = null;
        BigDecimal orderQtySN = new BigDecimal(0L);
        BigDecimal orderQtySNScrapped = new BigDecimal(0L);
        BigDecimal orderQtyIP = new BigDecimal(0L);
        BigDecimal orderQtyIPAccept = new BigDecimal(0L);
        BigDecimal orderQtyIPScrap = new BigDecimal(0L);

        WorkOrderCompleteResponse workOrderCompleteResponse = new WorkOrderCompleteResponse();

        SnSetup snSetup = snSetupDAO.getSnSetup(workOrderCompleteRequest.getBusinessUnit());
        defaultScrapOperation = snSetup.getDfltScrapOpCode();

        GWorkOrders gWorkOrders = (GWorkOrders) workOrderDAO.getGWorkOrder(workOrderCompleteRequest.getOrderNum(), workOrderCompleteRequest.getBusinessUnit());
        routeRev = gWorkOrders.getRouteRev();
        orderQty = gWorkOrders.getOrderQty();

        gBusinessUnit = (GBusinessUnit) businessUnitDAO.getGBusinessUnit(workOrderCompleteRequest.getBusinessUnit());

        gItemMaster = itemDAO.getItemMasterWithMatchingWorkOrder(workOrderCompleteRequest.getOrderNum(), workOrderCompleteRequest.getBusinessUnit(), gBusinessUnit.getParentBu());

        // Check for open NCs 
        if ((gBusinessUnit.getPrvntWoCloseOpenNc().equals(TRUE_FLAG)) && (gItemMaster.getPrvntWoCloseOpenNc().equals(TRUE_FLAG))) {
            BigDecimal openNcCount = inspectionDAO.getNonConformCount(workOrderCompleteRequest.getOrderNum(), workOrderCompleteRequest.getBusinessUnit());
            if (openNcCount.compareTo(new BigDecimal(0)) == 1) {
                workOrderCompleteResponse.setCanClose("N");
                workOrderCompleteResponse.getResults().add("There are " + openNcCount.toPlainString() + " Open Nonconformance(s)");
            }
        }
        // Check for open IPs
        if ((gBusinessUnit.getPrvntWoCloseOpenIp().equals(TRUE_FLAG)) && (gItemMaster.getPrvntWoCloseOpenIp().equals(TRUE_FLAG))) {
            int inspectionsInProgress = inspectionDAO.getOpenInspectionCount(workOrderCompleteRequest.getOrderNum(), workOrderCompleteRequest.getBusinessUnit());
            if (inspectionsInProgress > 0) {
                workOrderCompleteResponse.setCanClose("N");
                workOrderCompleteResponse.getResults().add("There are " + inspectionsInProgress + " Open IP Inspection(s)");
            }
        }
        // Check for missing configurations associated to the work order
        if ((gBusinessUnit.getPrvntWoCloseMissingConfig().equals(TRUE_FLAG)) && 
                (gItemMaster.getPrvntWoCloseMissingConfig().equals(TRUE_FLAG)) &&
                (TRUE_FLAG.equals(gItemMaster.getConfigurationRequired()))) {
            
            BigDecimal configCount =  itemDAO.getSnUpperLevelSumUlQuantity(workOrderCompleteRequest.getOrderNum(), workOrderCompleteRequest.getBusinessUnit());
            if (configCount == null || configCount.longValue() == 0) {
                BigDecimal scrapCount = itemDAO.getSnUpperLevelConfigScrapCount(workOrderCompleteRequest.getOrderNum(), workOrderCompleteRequest.getBusinessUnit(), gItemMaster.getPartNumber(), defaultScrapOperation, "", "");
                if (0 == scrapCount.compareTo(new BigDecimal(0))) {
                    workOrderCompleteResponse.setCanClose("N");
                    workOrderCompleteResponse.getResults().add("The Part Number associated to the Work Order requires a Traceable Configuration and none is on file");
                }
            } else {
                if (configCount.longValue() < orderQty.longValue()) {
                    workOrderCompleteResponse.setCanClose("N");
                    workOrderCompleteResponse.getResults().add("The Part Number associated to the Work Order requires a Traceable Configuration and none is on file");
                }
            }
        }

        // Check for incomplete configurations associated to the work order
        if ((gBusinessUnit.getPrvntWoCloseIncompConfig().equals(TRUE_FLAG)) && (gItemMaster.getPrvntWoCloseIncompConfig().equals(TRUE_FLAG))) {
            //First check and see if any non-serialized configuration have been created for this work order that are not marked complete
            BigDecimal configCount = itemDAO.getSnUpperLevelConfigCount(workOrderCompleteRequest.getOrderNum(), workOrderCompleteRequest.getBusinessUnit(), "F", "");
            if (configCount.longValue() == 0) {
                // no incomplete configurations were found for the work order, so now lets check the individual Serial Numbers assigned to the work 
                // order and the Part Number from the work order that are not marked complete and have not been scrapped.   
                configCount = itemDAO.getSnUpperLevelConfigScrapCount(workOrderCompleteRequest.getOrderNum(), workOrderCompleteRequest.getBusinessUnit(), gItemMaster.getPartNumber(), defaultScrapOperation, "F", "");
            }
            if (configCount.longValue() > 0) {
                workOrderCompleteResponse.setCanClose("N");
                workOrderCompleteResponse.getResults().add("The Work Order has " + configCount.toPlainString() + " incomplete Traceable Configuration(s)");
            }
        }

        // Check for non device approved non-serialized configurations associated to the work order
        if ((gBusinessUnit.getPrvntWoCloseDeviceConfig().equals(TRUE_FLAG)) && (gItemMaster.getPrvntWoCloseDeviceConfig().equals(TRUE_FLAG))) {
            BigDecimal configCount = itemDAO.getSnUpperLevelConfigCount(workOrderCompleteRequest.getOrderNum(), workOrderCompleteRequest.getBusinessUnit(), "", "F");
            if (configCount.longValue() == 0) {
                configCount = itemDAO.getSnUpperLevelConfigScrapCount(workOrderCompleteRequest.getOrderNum(), workOrderCompleteRequest.getBusinessUnit(), gItemMaster.getPartNumber(), defaultScrapOperation, "", "F");
            }
            if (configCount.longValue() > 0) {
                workOrderCompleteResponse.setCanClose("N");
                workOrderCompleteResponse.getResults().add("The Work Order has " + configCount + " Traceable Configuration(s) that are not Device-Approved");
            }
        }

        // Check for Routed Operations do not have full Order Quantity completed
        if ((gBusinessUnit.getPrvntWoCloseRoutedQty().equals(TRUE_FLAG)) && 
                (gItemMaster.getPrvntWoCloseRoutedQty().equals(TRUE_FLAG)) && 
                (routeRev > 0)) {
            logger.debug("WO NUM : "+workOrderCompleteRequest.getOrderNum() +", BUSINESS UNIT : "+workOrderCompleteRequest.getBusinessUnit() +", ROUTE_REV : "+routeRev);
            List<GWorkOrderOperationSteps> gWorkOrderOperationStepsList
                    = workOrderDAO.getGWorkOrderOperationSteps(
                            workOrderCompleteRequest.getOrderNum(),
                            workOrderCompleteRequest.getBusinessUnit(),
                            routeRev);
            
            for (GWorkOrderOperationSteps gWorkOrderOperationSteps : gWorkOrderOperationStepsList) {
                
                orderQtySN = new BigDecimal(0L);
                orderQtySNScrapped = new BigDecimal(0L);
                orderQtyIP = new BigDecimal(0L);
                orderQtyIPAccept = new BigDecimal(0L);
                orderQtyIPScrap = new BigDecimal(0L);

                orderQtySN = orderQtySN.add((BigDecimal) transactionDAO.getSnTransHistDateCodeQty(workOrderCompleteRequest.getOrderNum(), workOrderCompleteRequest.getBusinessUnit(), gWorkOrderOperationSteps.getOperationCode(), gWorkOrderOperationSteps.getStepOrder(), gWorkOrderOperationSteps.getStepOrderSub()));
                orderQtySNScrapped = orderQtySNScrapped.add((BigDecimal) transactionDAO.getSnTransHistScrappedSerialNumbers(workOrderCompleteRequest.getOrderNum(), workOrderCompleteRequest.getBusinessUnit(), gWorkOrderOperationSteps.getOperationCode()));
                orderQtyIP = orderQtyIP.add((BigDecimal) transactionDAO.getIpTransactionTotQty(workOrderCompleteRequest.getOrderNum(), workOrderCompleteRequest.getBusinessUnit(), gWorkOrderOperationSteps.getOperationCode(), gWorkOrderOperationSteps.getStepOrder(), gWorkOrderOperationSteps.getStepOrderSub()));
                IpRecord ipRecord = (IpRecord) inspectionDAO.getOneIpRecord(workOrderCompleteRequest.getOrderNum(), workOrderCompleteRequest.getBusinessUnit(), gWorkOrderOperationSteps.getOperationCode(), gWorkOrderOperationSteps.getStepOrder(), gWorkOrderOperationSteps.getStepOrderSub());
                if (ipRecord != null) {
                    orderQtyIPAccept = orderQtyIPAccept.add(ipRecord.getQtyAccepted());
                    orderQtyIPScrap = orderQtyIPScrap.add(ipRecord.getQtyScrap());
                }
                if ((orderQtySN.longValue() + orderQtySNScrapped.longValue() + orderQtyIP.longValue() + orderQtyIPAccept.longValue() + orderQtyIPScrap.longValue()) < orderQty.longValue()) {
                    workOrderCompleteResponse.setCanClose("N");
                    workOrderCompleteResponse.getResults().add("The Work Order's Total Order Quantity " + orderQty.longValue() + " has not been completed for one or more Operation Steps on the Routing");
                    break;
                }
            }
        }

        if (workOrderCompleteResponse.getCanClose().equals("N")) {
            workOrderCompleteResponse.getResults().add(0, "Cannot Close This Work Order due to the following reasons:");
        }
        logger.debug("WorkOrderCompleteResponse : " + workOrderCompleteResponse);
        return workOrderCompleteResponse;
    }
}
