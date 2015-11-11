package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.dto.WorkOrderCompleteRequest;
import com.tiptech.tipqadatamodel.dto.WorkOrderCompleteResponse;
import java.math.BigDecimal;
import java.math.BigInteger;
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

    public WorkOrderCompleteResponse calculateWorkOrderComplete(WorkOrderCompleteRequest workOrderCompleteRequest) {
        String defaultScrapOperation = new String();
        Long routeRev = 0L;
        BigDecimal orderQty = new BigDecimal(0L);
        GBusinessUnit gBusinessUnit = null;
        GItemMaster gItemMaster = null;
        WorkOrderCompleteResponse workOrderCompleteResponse = new WorkOrderCompleteResponse();

        SnSetup snSetup = itemDAO.getSnSetup(workOrderCompleteRequest.getBusinessUnit());
        defaultScrapOperation = snSetup.getDfltScrapOpCode();

        GWorkOrders gWorkOrders = (GWorkOrders) workOrderDAO.getGWorkOrder(workOrderCompleteRequest.getOrderNum(), workOrderCompleteRequest.getBusinessUnit());
        routeRev = gWorkOrders.getRouteRev();
        orderQty = gWorkOrders.getOrderQty();

        gBusinessUnit = (GBusinessUnit) businessUnitDAO.getGBusinessUnit(workOrderCompleteRequest.getBusinessUnit());

        gItemMaster = itemDAO.getItemMaster(workOrderCompleteRequest.getOrderNum(), workOrderCompleteRequest.getBusinessUnit());

        // Check for open NCs 
        if ((gBusinessUnit.getPrvntWoCloseOpenNc().equals("T")) && (gItemMaster.getPrvntWoCloseOpenNc().equals("T"))) {
            long openNcCount = inspectionDAO.getNonConformCount(workOrderCompleteRequest.getOrderNum(), workOrderCompleteRequest.getBusinessUnit());
            if (openNcCount > 0) {
                workOrderCompleteResponse.setCanClose("N");
                workOrderCompleteResponse.getResults().add("There are " + openNcCount + " Open Nonconformance(s)");
            }
        }
        // Check for open IPs
        if ((gBusinessUnit.getPrvntWoCloseOpenIp().equals("T")) && (gItemMaster.getPrvntWoCloseOpenIp().equals("T"))) {
            int inspectionsInProgress = inspectionDAO.getOpenInspectionCount(workOrderCompleteRequest.getOrderNum(), workOrderCompleteRequest.getBusinessUnit());
            if (inspectionsInProgress > 0) {
                workOrderCompleteResponse.setCanClose("N");
                workOrderCompleteResponse.getResults().add("There are " + inspectionsInProgress + " Open IP Inspection(s)");
            }
        }
        // Check for missing configurations associated to the work order
        if ((gBusinessUnit.getPrvntWoCloseMissingConfig().equals("T")) && (gItemMaster.getPrvntWoCloseMissingConfig().equals("T"))) {
            Long configCount = itemDAO.getSnUpperLevelSumUlQuantity(workOrderCompleteRequest.getOrderNum(), workOrderCompleteRequest.getBusinessUnit());
            if (configCount == 0) {
                configCount = itemDAO.getSnUpperLevelConfigScrapCount(workOrderCompleteRequest.getOrderNum(), workOrderCompleteRequest.getBusinessUnit(), gItemMaster.getPartNumber(), defaultScrapOperation, null, null);
                if (configCount == 0) {
                    workOrderCompleteResponse.setCanClose("N");
                    workOrderCompleteResponse.getResults().add("The Part Number associated to the Work Order requires a Traceable Configuration and none is on file");
                }

                int compareResult = new BigInteger(configCount.toString()).compareTo(orderQty.toBigInteger());
                if (compareResult < 0) {
                    workOrderCompleteResponse.setCanClose("N");
                    workOrderCompleteResponse.getResults().add("The Part Number associated to the Work Order requires a Traceable Configuration whose quantity matches the Work Order quantity and none is on file");
                }
            }
        }

        // Check for incomplete configurations associated to the work order
        if ((gBusinessUnit.getPrvntWoCloseIncompConfig().equals("T")) && (gItemMaster.getPrvntWoCloseIncompConfig().equals("T"))) {
            //First check and see if any non-serialized configuration have been created for this work order that are not marked complete
            Long configCount = itemDAO.getSnUpperLevelConfigCount(workOrderCompleteRequest.getOrderNum(), workOrderCompleteRequest.getBusinessUnit(), "F", "");
            if (configCount == 0) {
                // no incomplete configurations were found for the work order, so now lets check the individual Serial Numbers assigned to the work 
                // order and the Part Number from the work order that are not marked complete and have not been scrapped.   
                configCount = itemDAO.getSnUpperLevelConfigScrapCount(workOrderCompleteRequest.getOrderNum(), workOrderCompleteRequest.getBusinessUnit(), gItemMaster.getPartNumber(), defaultScrapOperation, "F", "");
                if (configCount > 0) {
                    workOrderCompleteResponse.setCanClose("N");
                    workOrderCompleteResponse.getResults().add("The Work Order has " + configCount + " incomplete Traceable Configuration(s)");
                }
            }
        }

        // Check for non device approved non-serialized configurations associated to the work order
        if ((gBusinessUnit.getPrvntWoCloseDeviceConfig().equals("T")) && (gItemMaster.getPrvntWoCloseDeviceConfig().equals("T"))) {
            Long configCount = itemDAO.getSnUpperLevelConfigCount(workOrderCompleteRequest.getOrderNum(), workOrderCompleteRequest.getBusinessUnit(), "", "F");
            if (configCount == 0) {
                configCount = itemDAO.getSnUpperLevelConfigScrapCount(workOrderCompleteRequest.getOrderNum(), workOrderCompleteRequest.getBusinessUnit(), gItemMaster.getPartNumber(), defaultScrapOperation, "", "F");
                if (configCount > 0) {
                    workOrderCompleteResponse.setCanClose("N");
                    workOrderCompleteResponse.getResults().add("The Work Order has " + configCount + " Traceable Configuration(s) that are not Device Approved");
                }
            }
        }
        return workOrderCompleteResponse;
    }
}
