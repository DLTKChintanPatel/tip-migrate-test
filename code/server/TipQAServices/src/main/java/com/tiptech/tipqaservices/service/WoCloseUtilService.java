// LINT_TAG 31A711A7A9E698768C697DF4CA96719C6E752AA8C2F02E89B42F3FC32D22B9D9
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GSerialAssignDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.dto.SFEToolUsageDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderCompleteResponse;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.SerialListResponseDTO;
import com.tiptech.tipqaservices.service.utils.InspectionUtilService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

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

    @Autowired
    private NonconformanceDAO nonconformanceDAO;

    public String updateWOAndWOOperationStepRecords(
            String workOrder,
            String businessUnit,
            String masterBusinessUnit,
            String operationCode,
            long stepOrder,
            long subStepOrder,
            boolean updateQty,
            BigDecimal inspectionQty, BigDecimal scrapQty, BigDecimal ncrQty,
            String whoModified, Date modifiedDate, boolean isFromInterface, boolean isVoidingNC) throws Exception {
        return this.updateWOAndWOOperationStepRecords(workOrder, businessUnit, masterBusinessUnit, operationCode,
                stepOrder, subStepOrder, updateQty, inspectionQty, scrapQty, ncrQty, 
                inspectionQty, scrapQty, ncrQty, whoModified, modifiedDate,
                isFromInterface, isVoidingNC, null, BigDecimal.ZERO);
    }

    public String updateWOAndWOOperationStepRecords(
            String workOrder,
            String businessUnit,
            String masterBusinessUnit,
            String operationCode,
            long stepOrder,
            long subStepOrder,
            boolean updateQty,
            BigDecimal inspectionQty, BigDecimal scrapQty, BigDecimal ncrQty,
            String whoModified, Date modifiedDate, boolean isFromInterface, boolean isVoidingNC, Long ncsn) throws Exception {
        return updateWOAndWOOperationStepRecords(workOrder, businessUnit, masterBusinessUnit, operationCode,
                stepOrder, subStepOrder, updateQty, inspectionQty, scrapQty, ncrQty, 
                inspectionQty, scrapQty, ncrQty, whoModified, modifiedDate, isFromInterface, isVoidingNC, ncsn,
                BigDecimal.ZERO);
    }

    public String updateWOAndWOOperationStepRecords(
            String workOrder,
            String businessUnit,
            String masterBusinessUnit,
            String operationCode,
            long stepOrder,
            long subStepOrder,
            boolean updateQty,
            BigDecimal operationStepInspectionQty, BigDecimal operationStepScrapQty, BigDecimal operationStepNcrQty,
            BigDecimal totalInspectionQty, BigDecimal totalScrapQty, BigDecimal totalNcrQty,
            String whoModified, Date modifiedDate, boolean isFromInterface, boolean isVoidingNC, Long ncsn,
            BigDecimal newlyAddedSerialsQty) throws Exception {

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
                    if(gWorkOrders.getAuditTrailRevision() == null) {
                        gWorkOrders.setAuditTrailRevision(0L);
                    }
                    gWorkOrders.setAuditTrailRevision(gWorkOrders.getAuditTrailRevision() + 1);
                    gWorkOrders.setWorkOrderRevision(gWorkOrders.getWorkOrderRevision()+1L);
                    gWorkOrders.setWhoModifiedRouting(whoModified);
                    gWorkOrders.setDateModifiedRouting(modifiedDate);
                    workOrderDAO.saveGWorkOrders(gWorkOrders);
                }
                gWorkOrderOperationSteps.setDateModifiedStep(modifiedDate);
                gWorkOrderOperationSteps.setWhoModifiedStep(whoModified);
                woCloseVerificationMsg = updateQtyAndStatusInWOOperationSteps(updateQty, operationStepInspectionQty, operationStepScrapQty, gWorkOrderOperationSteps.getStepQty(), operationStepNcrQty, gWorkOrderOperationSteps, totalInspectionQty, totalScrapQty, totalNcrQty, isFromInterface, isVoidingNC, ncsn, newlyAddedSerialsQty);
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
            BigDecimal totalInspQty,
            BigDecimal totalScrapQty,
            BigDecimal totalNcrQty,
            boolean isFromInterface, boolean isVoidingNC, Long ncsn,
            BigDecimal newlyAddedSerialsQty) throws Exception {
        String woCloseVerificationMsg = null;
        if (updateQty) {
            BigDecimal qtyInspected = ((inspQty != null) ? inspQty : BigDecimal.ZERO);

            // Only update accepted quantity for inspection-type operations (S or I types)
            // N-type operations (manufacturing) should not update accepted quantities
            String operationType = gWorkOrderOperationSteps.getLaunchExternalType().toUpperCase();

            if (("S".equals(operationType) || "I".equals(operationType)) && !qtyInspected.equals(BigDecimal.ZERO)) {
                if (gWorkOrderOperationSteps.getQtyAccepted() != null) {
                    gWorkOrderOperationSteps.setQtyAccepted(gWorkOrderOperationSteps.getQtyAccepted().add(qtyInspected));
                } else {
                    gWorkOrderOperationSteps.setQtyAccepted(qtyInspected);
                }
            }
            BigDecimal qtyScrapped = ((scrapQty != null) ? scrapQty : BigDecimal.ZERO);
            if (gWorkOrderOperationSteps.getQtyScrap()!= null) {
                gWorkOrderOperationSteps.setQtyScrap(gWorkOrderOperationSteps.getQtyScrap().add(qtyScrapped));
            } else {
                gWorkOrderOperationSteps.setQtyScrap(qtyScrapped);
            }
            BigDecimal qtyNcr = ((ncrQty != null) ? ncrQty : BigDecimal.ZERO);
            if (gWorkOrderOperationSteps.getQtyNcr()!= null && !isVoidingNC) {
                BigDecimal newNcrQty = gWorkOrderOperationSteps.getQtyNcr().add(qtyNcr);
                // When NC is closed, ensure NCR quantity doesn't become negative - set to 0 instead
                if (newNcrQty.compareTo(BigDecimal.ZERO) < 0) {
                    gWorkOrderOperationSteps.setQtyNcr(BigDecimal.ZERO);
                } else {
                    gWorkOrderOperationSteps.setQtyNcr(newNcrQty);
                }
            } else {
                gWorkOrderOperationSteps.setQtyNcr(qtyNcr);
            }
        }

        // Update the original operation step's NCR quantity to 0 if NC was moved to a different operation step
        if (ncsn != null && ncsn > 0) {

            String currentOperationCode = gWorkOrderOperationSteps.getOperationCode();
            long currentStepOrder = gWorkOrderOperationSteps.getStepOrder();
            long currentStepOrderSub = gWorkOrderOperationSteps.getStepOrderSub();

            // Get NC record using ncsn and businessUnit
            Nonconform ncRecord = nonconformanceDAO.getNonconformance(ncsn, gWorkOrderOperationSteps.getBusinessUnit());

            if (ncRecord != null) {

                // Only process if it's different from the current operation step
                if (!currentOperationCode.equals(ncRecord.getOperationCode()) || 
                    currentStepOrder != ncRecord.getStepOrder() ||
                    currentStepOrderSub != ncRecord.getStepOrderSub()) {

                    // Get the original operation step using NC record properties
                    GWorkOrderOperationSteps originatingStep = workOrderDAO.getGWorkOrderOperationStep(
                        ncRecord.getWorkOrder(),
                        ncRecord.getOperationCode(),
                        String.valueOf(ncRecord.getStepOrder()),
                        String.valueOf(ncRecord.getStepOrderSub()),
                        gWorkOrderOperationSteps.getBusinessUnit(),
                        ""
                    );

                    if (originatingStep != null && originatingStep.getQtyNcr() != null && originatingStep.getQtyNcr().compareTo(BigDecimal.ZERO) > 0) {
                        // Set the original operation step's NCR quantity to zero
                        originatingStep.setQtyNcr(BigDecimal.ZERO);

                        // Process the originating operation step completion
                        processOperationStepCompletion(originatingStep, orderQty, isFromInterface, null, null, null, BigDecimal.ZERO);
                    }
                }
            }
        }

        // Process the current operation step completion using total quantities for status determination
        woCloseVerificationMsg = processOperationStepCompletion(gWorkOrderOperationSteps, orderQty, isFromInterface, totalInspQty, totalScrapQty, totalNcrQty, newlyAddedSerialsQty);
        return woCloseVerificationMsg;
    }

    private String processOperationStepCompletion(GWorkOrderOperationSteps gWorkOrderOperationSteps, BigDecimal orderQty, boolean isFromInterface, BigDecimal totalInspQty, BigDecimal totalScrapQty, BigDecimal totalNcrQty, BigDecimal newlyAddedSerialsQty) throws Exception {
        String woCloseVerificationMsg = null;
        String newStatus;
        if (totalInspQty != null || totalScrapQty != null || totalNcrQty != null) {
            // Use total quantities for status determination when provided
            newStatus = getNewOperationStatus(gWorkOrderOperationSteps, orderQty, isFromInterface, totalInspQty, totalScrapQty, newlyAddedSerialsQty);
        } else {
            // Use operation step's current quantities for status determination  
            newStatus = getNewOperationStatus(gWorkOrderOperationSteps, orderQty, isFromInterface, null, null, BigDecimal.ZERO);
        }
        Boolean shouldSendEmail = false;
        GWorkOrders wo = null;
        if (!newStatus.equals(gWorkOrderOperationSteps.getOperationStatus())) {
            shouldSendEmail = "C".equals(newStatus) || "S".equals(newStatus);
            gWorkOrderOperationSteps.setOperationStatus(newStatus);
            wo = workOrderDAO.getGWorkOrder(gWorkOrderOperationSteps.getWorkOrder(), gWorkOrderOperationSteps.getBusinessUnit());
            WorkOrderCompleteResponse workOrderCompleteResponse = shopFloorService.checkValidationForLastOperationStep(wo,
                    wo.getAuditTrailRevision(),
                    gWorkOrderOperationSteps.getOperationStatus(),
                    gWorkOrderOperationSteps.getBusinessUnit());
            if(workOrderCompleteResponse.isChangeOperationStatusToS()) {
                gWorkOrderOperationSteps.setOperationStatus("S");
                woCloseVerificationMsg = workOrderCompleteResponse.getResults() == null ? null : String.join("\n", workOrderCompleteResponse.getResults());
            }
        }
        if ("C".equals(gWorkOrderOperationSteps.getOperationStatus()) && wo!= null) {
            SFEToolUsageDTO sfeToolUsageDTO = new SFEToolUsageDTO();
            BeanUtils.copyProperties(gWorkOrderOperationSteps, sfeToolUsageDTO);
            sfeToolUsageDTO.setPartNumber(wo.getPartNumber());
            sfeToolUsageDTO.setOperation(gWorkOrderOperationSteps.getOperationCode());
            shopFloorService.saveToolUsageOnOperationStepCompletion(sfeToolUsageDTO);

            // Bug 2722304: This is the path that completes a host operation step relieved through NC
            // closure (e.g. an Operation Method=S step failed and dispositioned -> NC closed). It sets
            // status "C" but never creates the "SFE" outbound completion record, so the Operation
            // Outbound Agent has nothing to send to Costpoint. Create it here. Idempotent (won't
            // duplicate a record made by another completion path); gated to the UI flow (!isFromInterface)
            // and host steps. (wo != null => status just transitioned to "C".)
            if (!isFromInterface && "T".equals(gWorkOrderOperationSteps.getFromHost())) {
                shopFloorService.createInspectionOutboundRecordForNcClosedStep(wo, gWorkOrderOperationSteps);
            }
        }

        workOrderDAO.saveGWorkOrderOperationSteps(gWorkOrderOperationSteps, false);
        if (shouldSendEmail) {
            shopFloorService.sendSfeOpStepEmail(gWorkOrderOperationSteps, newStatus);
        }
        return woCloseVerificationMsg;
    }

    private String getNewOperationStatus(GWorkOrderOperationSteps operationStep, BigDecimal orderQty, boolean isFromInterface, BigDecimal totalInspQty, BigDecimal totalScrapQty, BigDecimal newlyAddedSerialsQty) throws Exception {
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
        if (totalInspQty != null && totalScrapQty != null) {
            // Use total quantities for status determination when provided
            BigDecimal totalAcceptedQty = (totalInspQty != null) ? totalInspQty : BigDecimal.ZERO;
            BigDecimal totalScrapQtyForStatus = (totalScrapQty != null) ? totalScrapQty : BigDecimal.ZERO;
            qtyAcceptedAndQtyScrappedCount = totalAcceptedQty.add(totalScrapQtyForStatus);
        } else {
            // Use operation step's current quantities
            if (operationStep.getQtyAccepted() == null) {
                qtyAcceptedAndQtyScrappedCount = scrapQtyCount;
            } else if (operationStep.getQtyScrap() == null){
                qtyAcceptedAndQtyScrappedCount = operationStep.getQtyAccepted();
            } else {
                qtyAcceptedAndQtyScrappedCount = operationStep.getQtyAccepted().add(scrapQtyCount);
            }
        }

        qtyAcceptedAndQtyScrappedCount = newlyAddedSerialsQty.equals(BigDecimal.ZERO)? qtyAcceptedAndQtyScrappedCount :
                qtyAcceptedAndQtyScrappedCount.add(newlyAddedSerialsQty);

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

    public String updateWOAndWOOperationStepRecordsWithSeparatedCounts(
            String workOrder,
            String businessUnit,
            String masterBusinessUnit,
            String operationCode,
            long stepOrder,
            long subStepOrder,
            boolean updateQty,
            BigDecimal operationStepInspectionQty, BigDecimal operationStepScrapQty, BigDecimal operationStepNcrQty,
            String whoModified, Date modifiedDate, boolean isFromInterface, boolean isVoidingNC, Long ncsn,
            int newlyAddedSerialsCount) throws Exception {

        // Call the existing overloaded method with separated quantities
        BigDecimal newlyAddedSerialsQty = BigDecimal.valueOf(newlyAddedSerialsCount);
        return updateWOAndWOOperationStepRecords(workOrder, businessUnit, masterBusinessUnit, operationCode,
                stepOrder, subStepOrder, updateQty, operationStepInspectionQty, operationStepScrapQty, operationStepNcrQty,
                operationStepInspectionQty, operationStepScrapQty, operationStepNcrQty, whoModified, modifiedDate, isFromInterface, isVoidingNC, ncsn,
                newlyAddedSerialsQty);
    }
}
