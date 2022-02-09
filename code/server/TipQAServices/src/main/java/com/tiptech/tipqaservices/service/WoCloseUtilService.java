// LINT_TAG AC6F0DD2996E9656676046699F1F5D9C6EFC89CC70136C48B851B1FDD4EE0EE4
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GSerialAssignDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.dto.WorkOrderCompleteResponse;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.SerialListResponseDTO;
import com.tiptech.tipqaservices.service.utils.InspectionUtilService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "WoCloseUtilService")
@Scope("singleton")
public class WoCloseUtilService {
    final static Logger logger = LogManager.getLogger(InspectionUtilService.class);
    @Autowired
    WorkOrderDAO workOrderDAO;

    @Autowired
    private ShopFloorService shopFloorService;

    @Autowired
    private SerialService serialService;

    @Autowired
    private GSerialAssignDAO serialAssignDAO;

    public String updateWOAndWOOperationStepRecords(
            String workOrder,
            String businessUnit,
            String masterBusinessUnit,
            String operationCode,
            long stepOrder,
            long subStepOrder,
            boolean updateQty,
            BigDecimal inspectionQty, BigDecimal scrapQty, BigDecimal ncrQty, String whoModified, Date modifiedDate, boolean isFromInterface) throws Exception {

        String woCloseVerificationMsg = null;
        if (StringHelper.isNullorEmpty(workOrder)
                || StringHelper.isNullorEmpty(businessUnit)
                || StringHelper.isNullorEmpty(operationCode)
                || stepOrder == 0
                || subStepOrder == 0) {
            logger.debug("Unable to updateRelation WO And WOOperationStep records due to insufficient inputs.");
            return woCloseVerificationMsg;
        }

        GWorkOrders gWorkOrders = workOrderDAO.getGWorkOrder(workOrder, businessUnit);
        if(gWorkOrders != null){
            GWorkOrderOperationSteps gWorkOrderOperationSteps = workOrderDAO.getGWorkOrderOperationStep(workOrder, operationCode, Long.toString(stepOrder), Long.toString(subStepOrder),businessUnit, "");
            if(gWorkOrderOperationSteps != null){
                if("REL".equals(gWorkOrders.getWorkOrderStatus())){
                    gWorkOrders.setWorkOrderStatus("WIP");
                    if(gWorkOrders.getRouteRev() == null) {
                        gWorkOrders.setRouteRev(0L);
                    }
                    gWorkOrders.setRouteRev(gWorkOrders.getRouteRev() + 1);
                    gWorkOrders.setWorkOrderRevision(gWorkOrders.getWorkOrderRevision()+1L);
                    workOrderDAO.saveGWorkOrders(gWorkOrders);
                }
                gWorkOrderOperationSteps.setDateModifiedStep(modifiedDate);
                gWorkOrderOperationSteps.setWhoModifiedStep(whoModified);
                woCloseVerificationMsg = updateQtyAndStatusInWOOperationSteps(updateQty, inspectionQty, scrapQty, gWorkOrders.getOrderQty(), ncrQty, gWorkOrderOperationSteps, isFromInterface);
            }
        }
        return woCloseVerificationMsg;
    }

    private String updateQtyAndStatusInWOOperationSteps(
            boolean updateQty,
            BigDecimal inspQty,
            BigDecimal scrapQty,
            BigDecimal orderQty,
            BigDecimal ncrQty,
            GWorkOrderOperationSteps gWorkOrderOperationSteps,
            boolean isFromInterface) throws Exception {
        String woCloseVerificationMsg = null;
        if (updateQty) {
            BigDecimal qtyInspected = ((inspQty != null) ? inspQty : BigDecimal.ZERO);
            if (gWorkOrderOperationSteps.getQtyAccepted() != null) {
                gWorkOrderOperationSteps.setQtyAccepted(gWorkOrderOperationSteps.getQtyAccepted().add(qtyInspected));
            } else {
                gWorkOrderOperationSteps.setQtyAccepted(qtyInspected);
            }
            BigDecimal qtyScrapped = ((scrapQty != null) ? scrapQty : BigDecimal.ZERO);
            if (gWorkOrderOperationSteps.getQtyScrap()!= null) {
                gWorkOrderOperationSteps.setQtyScrap(gWorkOrderOperationSteps.getQtyScrap().add(qtyScrapped));
            } else {
                gWorkOrderOperationSteps.setQtyScrap(qtyScrapped);
            }
            BigDecimal qtyNcr = ((ncrQty != null) ? ncrQty : BigDecimal.ZERO);
            if (gWorkOrderOperationSteps.getQtyNcr()!= null) {
                gWorkOrderOperationSteps.setQtyNcr(gWorkOrderOperationSteps.getQtyNcr().add(qtyNcr));
            } else {
                gWorkOrderOperationSteps.setQtyNcr(qtyNcr);
            }
        }

        String newStatus = getNewOperationStatus(gWorkOrderOperationSteps, orderQty, isFromInterface);
        GWorkOrders wo = null;
        Boolean isCompletingOpStep = null;
        Boolean shouldSendEmail = null;

        if (!newStatus.equals(gWorkOrderOperationSteps.getOperationStatus())) {
            shouldSendEmail = "C".equals(newStatus) || "S".equals(newStatus);
            gWorkOrderOperationSteps.setOperationStatus(newStatus);
            wo = workOrderDAO.getGWorkOrder(gWorkOrderOperationSteps.getWorkOrder(), gWorkOrderOperationSteps.getBusinessUnit());
            WorkOrderCompleteResponse workOrderCompleteResponse = shopFloorService.checkValidationForLastOperationStep(gWorkOrderOperationSteps.getWorkOrder(),
                    wo.getRouteRev(),
                    gWorkOrderOperationSteps.getOperationStatus(),
                    gWorkOrderOperationSteps.getBusinessUnit());
            if(workOrderCompleteResponse.isChangeOperationStatusToS()) {
                gWorkOrderOperationSteps.setOperationStatus("S");
                woCloseVerificationMsg = workOrderCompleteResponse.getResults() == null ? null : String.join("\n", workOrderCompleteResponse.getResults());
            }
        }

        workOrderDAO.saveGWorkOrderOperationSteps(gWorkOrderOperationSteps, false);
        if (shouldSendEmail) {
            isCompletingOpStep = "C".equals(gWorkOrderOperationSteps.getOperationStatus());
            GWorkOrderOperationSteps opStep = null;
            if (isCompletingOpStep) {
                opStep = shopFloorService.getNextOperationStep(gWorkOrderOperationSteps.getWorkOrder(), gWorkOrderOperationSteps.getBusinessUnit(),
                        gWorkOrderOperationSteps.getRouteRev(), gWorkOrderOperationSteps.getOperationCode(), gWorkOrderOperationSteps.getStepOrder(),
                        gWorkOrderOperationSteps.getStepOrderSub(), true);
            } else {
                PropertyHelper.copyProperties(gWorkOrderOperationSteps, opStep);
            }
            if (!isNull(opStep)) {
                shopFloorService.writeEmailRecordsForSfeOpSteps(opStep, isCompletingOpStep, wo, null);
            }
        }
        return woCloseVerificationMsg;
    }

    private String getNewOperationStatus(GWorkOrderOperationSteps operationStep, BigDecimal orderQty, boolean isFromInterface) throws Exception {
        String response = "S";
        List<GSerialAssign> gSerialAssignList = serialAssignDAO.getGSerialAssignRecords(operationStep.getWorkOrder(), operationStep.getBusinessUnit());
        BigDecimal scrapQtyCount = BigDecimal.ZERO;
        if(!gSerialAssignList.isEmpty()) {
            String partNumber = gSerialAssignList.get(0).getPartNumber();
            List<String> assignedSerials = gSerialAssignList.stream().map(GSerialAssign::getSerialnum).collect(Collectors.toList());
            //Get serials which are dispositioned to scrap or distroyed
            SerialListResponseDTO serialWithFailedDisposition = serialService.serialDispositionValidation( partNumber, operationStep.getBusinessUnit(), assignedSerials, isFromInterface );
            scrapQtyCount = new BigDecimal(serialWithFailedDisposition.getSerialList().size());
        }
        //Use scrap qty within all operation in work order, not just one operation step
        BigDecimal qtyAcceptedAndQtyScrappedCount;
        if (operationStep.getQtyAccepted() == null) {
            qtyAcceptedAndQtyScrappedCount = scrapQtyCount;
        } else if (operationStep.getQtyScrap() == null){
            qtyAcceptedAndQtyScrappedCount = operationStep.getQtyAccepted();
        } else {
            qtyAcceptedAndQtyScrappedCount = operationStep.getQtyAccepted().add(scrapQtyCount);
        }

        if(("T".equals(operationStep.getOpControlManufacturing()) &&
                (orderQty != null && operationStep.getQtyMfg() != null && orderQty.compareTo(operationStep.getQtyMfg().add(scrapQtyCount)) == 0) &&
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
