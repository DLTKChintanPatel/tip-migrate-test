// LINT_TAG E1C27AF1263AA3CDE21849B74A44884B2FE1596A7BE7675C5680FC6137F14406
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service.utils;

import com.tiptech.tipqadatamodel.dao.GSerialAssignDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceClosureDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.ShopFloorDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.IpRecord;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.dto.SFEToolUsageDTO;
import com.tiptech.tipqadatamodel.dto.UpdateWorkOrderOperationStepsRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderCompleteResponse;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationsResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.SerialListResponseDTO;
import com.tiptech.tipqaservices.dto.WoOperationStepCompletionQtyUpdateRequestDTO;
import com.tiptech.tipqaservices.service.SerialService;
import com.tiptech.tipqaservices.service.ShopFloorService;
import com.tiptech.tipqaservices.service.SnProcService;
import org.apache.commons.beanutils.BeanUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.BigInteger;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Service(value = "InspectionUtilService")
@Scope("singleton")
public class InspectionUtilService {

    final static Logger logger = LogManager.getLogger(InspectionUtilService.class);
    @Autowired
    WorkOrderDAO workOrderDAO;

    @Autowired
    private NonconformanceClosureDAO nonconformanceClosureDAO;

    @Autowired
    private NonconformanceDAO nonconformanceDAO;

    @Autowired
    private SnProcService snProcService;

    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private SerialService serialService;

    @Autowired
    private ShopFloorService shopFloorService;
    
    @Autowired
    private GSerialAssignDAO serialAssignDAO;

    @Autowired
    private ShopFloorDAO shopFloorDAO;

    public String updateWOAndWOOperationStepRecords(
            String workOrder,
            String businessUnit,
            String masterBusinessUnit,
            String operationCode,
            long stepOrder,
            long subStepOrder,
            boolean updateQty,
            BigDecimal inspectionQty, BigDecimal scrapQty, String whoModified, Date modifiedDate) throws Exception {
        return updateWOAndWOOperationStepRecords(workOrder, businessUnit, masterBusinessUnit, operationCode, stepOrder, subStepOrder,
                updateQty, inspectionQty, scrapQty, whoModified, modifiedDate, BigDecimal.ZERO, BigDecimal.ZERO, false, false, BigDecimal.ZERO);
    }

    public String updateWOAndWOOperationStepRecords(
            String workOrder,
            String businessUnit,
            String masterBusinessUnit,
            String operationCode,
            long stepOrder,
            long subStepOrder,
            boolean updateQty,
            BigDecimal inspectionQty,
            BigDecimal scrapQty,
            String whoModified,
            Date modifiedDate,
            BigDecimal acceptedMrbQty,
            BigDecimal ncrQtyToReduce,
            boolean donotExceedWoQty,
            boolean isFromInterface,
            BigDecimal scrapSerialNumberCount,
            BigDecimal additionalNcSerialNumberCount,
            Long ncsn) throws Exception {

        // Use inspectionQty for both operation step updates and status determination
        return updateWOAndWOOperationStepRecordsInternal(workOrder, businessUnit, masterBusinessUnit, operationCode, stepOrder, subStepOrder,
                updateQty, inspectionQty, scrapQty, whoModified, modifiedDate, acceptedMrbQty, ncrQtyToReduce, donotExceedWoQty, isFromInterface, scrapSerialNumberCount, additionalNcSerialNumberCount, ncsn);
    }

    public String updateWOAndWOOperationStepRecords(
            String workOrder,
            String businessUnit,
            String masterBusinessUnit,
            String operationCode,
            long stepOrder,
            long subStepOrder,
            boolean updateQty,
            BigDecimal inspectionQty,
            BigDecimal scrapQty,
            String whoModified,
            Date modifiedDate,
            BigDecimal acceptedMrbQty,
            BigDecimal ncrQtyToReduce,
            boolean donotExceedWoQty,
            boolean isFromInterface,
            BigDecimal scrapSerialNumberCount) throws Exception {

        return updateWOAndWOOperationStepRecordsInternal(workOrder, businessUnit, masterBusinessUnit, operationCode,
                stepOrder, subStepOrder, updateQty, inspectionQty, scrapQty, whoModified, modifiedDate, acceptedMrbQty,
                ncrQtyToReduce, donotExceedWoQty, isFromInterface, scrapSerialNumberCount, BigDecimal.ZERO, null);
    }

    private String updateWOAndWOOperationStepRecordsInternal(
            String workOrder,
            String businessUnit,
            String masterBusinessUnit,
            String operationCode,
            long stepOrder,
            long subStepOrder,
            boolean updateQty,
            BigDecimal inspectionQty,  // Used for both operation step quantity updates and status determination
            BigDecimal scrapQty,
            String whoModified,
            Date modifiedDate,
            BigDecimal acceptedMrbQty,
            BigDecimal ncrQtyToReduce,
            boolean donotExceedWoQty,
            boolean isFromInterface,
            BigDecimal scrapSerialNumberCount,
            BigDecimal additionalNcSerialNumberCount,
            Long ncsn) throws Exception {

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
                woCloseVerificationMsg = updateQtyAndStatusInWOOperationSteps(updateQty, inspectionQty, scrapQty, gWorkOrderOperationSteps.getStepQty() == null ? gWorkOrders.getOrderQty() : gWorkOrderOperationSteps.getStepQty(),
                        gWorkOrderOperationSteps, acceptedMrbQty, ncrQtyToReduce, donotExceedWoQty, isFromInterface, scrapSerialNumberCount, additionalNcSerialNumberCount, ncsn);
                if (isNullorEmpty(woCloseVerificationMsg)) {
                    WoOperationStepCompletionQtyUpdateRequestDTO req = shopFloorService.getWoOperationStepCompletionReq(gWorkOrders, gWorkOrderOperationSteps);
                    shopFloorService.updateSnTransToSpecificInstructionRelation(req, true, null);
                }
	    }
        }
        return woCloseVerificationMsg;
    }

    private String updateQtyAndStatusInWOOperationSteps(
            boolean updateQty,
            BigDecimal inspQty,
            BigDecimal scrapQty,
            BigDecimal orderQty,
            GWorkOrderOperationSteps gWorkOrderOperationSteps,
            BigDecimal acceptedMrbQty,
            BigDecimal ncrQtyToReduce,
            boolean donotExceedWoQty,
            boolean isFromInterface,
            BigDecimal scrapSerialNumberCount,
            BigDecimal additionalNcSerialNumberCount,
            Long ncsn) throws Exception {
        String woCloseVerificationMsg = null;
        if (updateQty) {
            BigDecimal qtyInspected = ((inspQty != null) ? inspQty : BigDecimal.ZERO);
            qtyInspected = qtyInspected.add(acceptedMrbQty);
            if (gWorkOrderOperationSteps.getQtyAccepted() != null) {
                gWorkOrderOperationSteps.setQtyAccepted(gWorkOrderOperationSteps.getQtyAccepted().add(qtyInspected));
            } else {
                gWorkOrderOperationSteps.setQtyAccepted(qtyInspected);
            }
            if (donotExceedWoQty && gWorkOrderOperationSteps.getQtyAccepted().compareTo(orderQty) > 0) {
                gWorkOrderOperationSteps.setQtyAccepted(orderQty);
            }
            BigDecimal qtyScrapped = ((scrapQty != null) ? scrapQty : BigDecimal.ZERO);
            if (gWorkOrderOperationSteps.getQtyScrap()!= null) {
                gWorkOrderOperationSteps.setQtyScrap(gWorkOrderOperationSteps.getQtyScrap().add(qtyScrapped));
            } else {
                gWorkOrderOperationSteps.setQtyScrap(qtyScrapped);
            }

            if (gWorkOrderOperationSteps.getQtyNcr() != null) {
                gWorkOrderOperationSteps.setQtyNcr(gWorkOrderOperationSteps.getQtyNcr().subtract(acceptedMrbQty));
                if (gWorkOrderOperationSteps.getQtyNcr().compareTo(BigDecimal.ZERO) > 0) {
                    gWorkOrderOperationSteps.setQtyNcr(gWorkOrderOperationSteps.getQtyNcr().subtract(ncrQtyToReduce));
                }
            }
        }

        if (ncsn != null && ncsn > 0) {
            // Find the Nonconformance record using ncsn and businessUnit
            Nonconform ncRecord = nonconformanceDAO.getNonconformance(ncsn, gWorkOrderOperationSteps.getBusinessUnit());

            // Check if NC record's operation step details match current operation step
            if (ncRecord != null) {
                String ncOpCode = ncRecord.getOperationCode();
                Long ncStepOrder = ncRecord.getStepOrder();
                Long ncStepOrderSub = ncRecord.getStepOrderSub();

                String currentOpCode = gWorkOrderOperationSteps.getOperationCode();
                Long currentStepOrder = gWorkOrderOperationSteps.getStepOrder();
                Long currentStepOrderSub = gWorkOrderOperationSteps.getStepOrderSub();

                // If values are not same, find the NC record's related operation step
                if (!ncOpCode.equals(currentOpCode) ||
                    !ncStepOrder.equals(currentStepOrder) ||
                    !ncStepOrderSub.equals(currentStepOrderSub)) {

                    // Find the NC record's related operation step
                    GWorkOrderOperationSteps ncRelatedOpStep = workOrderDAO.getGWorkOrderOperationStep(
                        gWorkOrderOperationSteps.getWorkOrder(),
                        ncOpCode,
                        String.valueOf(ncStepOrder),
                        String.valueOf(ncStepOrderSub),
                        gWorkOrderOperationSteps.getBusinessUnit(),
                        ""
                    );

                    // Handle the NC related operation step
                    if (ncRelatedOpStep != null && ncRelatedOpStep.getQtyNcr() != null && ncRelatedOpStep.getQtyNcr().compareTo(BigDecimal.ZERO) > 0) {
                        logger.debug("Found NC related operation step: " + ncOpCode + ", " + ncStepOrder + ", " + ncStepOrderSub + " for ncsn: " + ncsn);

                        if (ncRelatedOpStep.getQtyNcr() != null && ncRelatedOpStep.getQtyNcr().compareTo(BigDecimal.ZERO) > 0) {
                            // Set the NC related operation step's NCR quantity to zero
                            ncRelatedOpStep.setQtyNcr(BigDecimal.ZERO);

                            // Process the updated NC related operation step status and completion
                            processOperationStepStatusAndCompletion(ncRelatedOpStep, orderQty, isFromInterface, BigDecimal.ZERO, BigDecimal.ZERO, null);
                        }
                    }
                }
            }
        }

        return processOperationStepStatusAndCompletion(gWorkOrderOperationSteps, orderQty, isFromInterface, scrapSerialNumberCount, additionalNcSerialNumberCount, woCloseVerificationMsg);
    }

    private String processOperationStepStatusAndCompletion(
            GWorkOrderOperationSteps gWorkOrderOperationSteps, 
            BigDecimal orderQty, 
            boolean isFromInterface, 
            BigDecimal scrapSerialNumberCount, 
            BigDecimal additionalNcSerialNumberCount, 
            String woCloseVerificationMsg) throws Exception {

        GWorkOrders wo = null;
        String newStatus = getNewOperationStatus(gWorkOrderOperationSteps, orderQty, isFromInterface, scrapSerialNumberCount, additionalNcSerialNumberCount);
        if (!newStatus.equals(gWorkOrderOperationSteps.getOperationStatus())) {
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
            shopFloorService.sendSfeOpStepEmail(gWorkOrderOperationSteps, newStatus);
        }
        if (isNullorEmpty(woCloseVerificationMsg)) {
            workOrderDAO.saveGWorkOrderOperationSteps(gWorkOrderOperationSteps, false);
            if ("C".equals(gWorkOrderOperationSteps.getOperationStatus()) && wo!= null) {
                SFEToolUsageDTO sfeToolUsageDTO = new SFEToolUsageDTO();
                org.springframework.beans.BeanUtils.copyProperties(gWorkOrderOperationSteps, sfeToolUsageDTO);
                sfeToolUsageDTO.setPartNumber(wo.getPartNumber());
                sfeToolUsageDTO.setOperation(gWorkOrderOperationSteps.getOperationCode());
                shopFloorService.saveToolUsageOnOperationStepCompletion(sfeToolUsageDTO);

                // Bug 2722304: This is the actual point where a host operation step completed through
                // inspection / NC closure transitions to "C" (e.g. an Operation Method=S step that was
                // failed and dispositioned). The normal SFE completion flow that creates the "SFE"
                // outbound record is never invoked on this path, so create it here. Gated to the UI flow
                // (!isFromInterface); the call is idempotent so it cannot duplicate a record created by
                // the NC-closure qty-update path. (wo != null means the status just transitioned to "C".)
                if (!isFromInterface && "T".equals(gWorkOrderOperationSteps.getFromHost())) {
                    shopFloorService.createInspectionOutboundRecordForNcClosedStep(wo, gWorkOrderOperationSteps);
                }
            }
        }
        if("C".equals(gWorkOrderOperationSteps.getOperationStatus())) {
            UpdateWorkOrderOperationStepsRequestDTO parentCheckRequest = new UpdateWorkOrderOperationStepsRequestDTO();
            BeanUtils.copyProperties(parentCheckRequest, gWorkOrderOperationSteps);
            parentCheckRequest.setMfgQty(gWorkOrderOperationSteps.getQtyAccepted().longValue());
            shopFloorService.checkUpdateParentOperation(parentCheckRequest, null);
        }

        return woCloseVerificationMsg;
    }

    private String getNewOperationStatus(GWorkOrderOperationSteps operationStep, BigDecimal orderQty, boolean isFromInterface, BigDecimal scrapSerialNumberCount, BigDecimal additionalNcSerialNumberCount) throws Exception {
        String response = "S";
        Long minStepSn = shopFloorDAO.getMinStepSn(operationStep.getWorkOrder(), operationStep.getOperationCode(), operationStep.getStepOrder(), operationStep.getStepOrderSub(), operationStep.getBusinessUnit());
        List<GSerialAssign> gSerialAssignList = serialAssignDAO.getSerialNumbersByStep(minStepSn, operationStep.getBusinessUnit());
        BigDecimal scrapQtyCount = BigDecimal.ZERO;
        if(!gSerialAssignList.isEmpty()) {
            String partNumber = gSerialAssignList.get(0).getPartNumber();
            List<String> assignedSerials = gSerialAssignList.stream().map(GSerialAssign::getSerialnum).collect(Collectors.toList());
            //Get serials which are dispositioned to scrap or distroyed
            SerialListResponseDTO serialWithFailedDisposition = serialService.serialDispositionValidation( partNumber, operationStep.getBusinessUnit(), assignedSerials, isFromInterface );
            scrapQtyCount = new BigDecimal(serialWithFailedDisposition.getSerialList().size());
        } else {
            scrapQtyCount = operationStep.getQtyScrap();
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
        qtyAcceptedAndQtyScrappedCount = qtyAcceptedAndQtyScrappedCount.add(scrapSerialNumberCount).add(additionalNcSerialNumberCount);
        if(qtyAcceptedAndQtyScrappedCount.compareTo(orderQty)>0){
            qtyAcceptedAndQtyScrappedCount = orderQty;
        }
        if(("T".equals(operationStep.getOpControlManufacturing()) &&
                (orderQty != null && operationStep.getQtyMfg() != null && orderQty.compareTo(operationStep.getQtyMfg().add(scrapQtyCount)) == 0) &&
                "F".equals(operationStep.getOpControlInspection()))) {
            response = "C";
        } else if(("I".equals(operationStep.getLaunchExternalType()) || "F".equals(operationStep.getOpControlManufacturing())) &&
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
            long stepOrder,
            long subStepOrder,
            BigDecimal inspectionQty, BigDecimal rejectQuantity, BigDecimal ncrQuantity, String whoModified, Date modifiedDate, boolean isFromInterface) throws Exception {

        if (StringHelper.isNullorEmpty(workOrder)
                || StringHelper.isNullorEmpty(businessUnit)
                || StringHelper.isNullorEmpty(operationCode)
                || stepOrder == 0
                || subStepOrder == 0) {
            logger.debug("Unable to updateRelation WO And WOOperationStep records due to insufficient inputs.");
            return;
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
                updateQtyAndStatusInWOOperationStepsForNC(inspectionQty, rejectQuantity, ncrQuantity, gWorkOrderOperationSteps.getStepQty(),
                        gWorkOrderOperationSteps, isFromInterface, gWorkOrders);
            }
        }
    }

    private void updateQtyAndStatusInWOOperationStepsForNC(
            BigDecimal inspQty,
            BigDecimal rejectQty,
            BigDecimal ncrQty,
            BigDecimal orderQty,
            GWorkOrderOperationSteps gWorkOrderOperationSteps,
            boolean isFromInterface, GWorkOrders gWorkOrders) throws Exception {

        BigDecimal qtyInspected = ((inspQty != null) ? inspQty : BigDecimal.ZERO);
        BigDecimal qtyRejected = ((rejectQty != null) ? rejectQty : BigDecimal.ZERO);
        BigDecimal qtyNonconform = ((ncrQty != null) ? ncrQty : BigDecimal.ZERO);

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

        // When NC is closed, set NCR quantity to 0 by using the calculated qtyNonconform value
        // For NC closure, qtyNonconform should be negative of current NCR quantity to make final result 0
        if (gWorkOrderOperationSteps.getQtyNcr() != null) {
            BigDecimal newNcrQty = gWorkOrderOperationSteps.getQtyNcr().add(qtyNonconform);
            if (newNcrQty.compareTo(BigDecimal.ZERO) >= 0) {
                gWorkOrderOperationSteps.setQtyNcr(newNcrQty);
            } else {
                // If the calculation would result in negative NCR quantity, set it to 0
                gWorkOrderOperationSteps.setQtyNcr(BigDecimal.ZERO);
            }
        } else {
            if (qtyNonconform.compareTo(BigDecimal.ZERO) >= 0) {
                gWorkOrderOperationSteps.setQtyNcr(qtyNonconform);
            } else {
                // If qtyNonconform is negative and current NCR is null, set to 0
                gWorkOrderOperationSteps.setQtyNcr(BigDecimal.ZERO);
            }
        }

        String previousOperationStatus = gWorkOrderOperationSteps.getOperationStatus();
        String newStatus = getNewOperationStatus(gWorkOrderOperationSteps, orderQty, isFromInterface, BigDecimal.ZERO, BigDecimal.ZERO);
        if (!newStatus.equals(gWorkOrderOperationSteps.getOperationStatus())) {
            gWorkOrderOperationSteps.setOperationStatus(newStatus);
        }

        if ("C".equals(gWorkOrderOperationSteps.getOperationStatus()) ) {
            SFEToolUsageDTO sfeToolUsageDTO = new SFEToolUsageDTO();
            org.springframework.beans.BeanUtils.copyProperties(gWorkOrderOperationSteps, sfeToolUsageDTO);
            sfeToolUsageDTO.setPartNumber(gWorkOrders.getPartNumber());
            sfeToolUsageDTO.setOperation(gWorkOrderOperationSteps.getOperationCode());
            shopFloorService.saveToolUsageOnOperationStepCompletion(sfeToolUsageDTO);
        }

        workOrderDAO.saveGWorkOrderOperationSteps(gWorkOrderOperationSteps, false);

        // Bug 2722304: When NC closure completes a host operation step (e.g. an Operation Method=S
        // inspection step that was failed and dispositioned), the normal SFE completion flow that
        // creates the "SFE" outbound record is never invoked. Create that record here on the
        // transition into "C" so the Operation Outbound Agent sends the completion back to Costpoint.
        // Gated to the SFE UI flow (!isFromInterface); inbound-interface processing creates its own
        // outbound records and runs without an interactive user context.
        if (!isFromInterface && "C".equals(gWorkOrderOperationSteps.getOperationStatus()) && !"C".equals(previousOperationStatus)) {
            shopFloorService.createInspectionOutboundRecordForNcClosedStep(gWorkOrders, gWorkOrderOperationSteps);
        }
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
                    BigDecimal inspectionQtyToAcceptOrScrap = snProcService.quantityToAddOrRemoveAsAcceptedOrScrap(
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

                    Date currentDBDate = dateUtils.getCurrentUTCDate();
                    updateWOAndWOOperationStepRecordsForNC(
                        ipInspection.getWorkOrder(),
                        businessUnit,
                        ipInspection.getOperationCode(),
                        ((ipInspection.getStepOrder() != null) ? Math.toIntExact(ipInspection.getStepOrder()): 0),
                        ((ipInspection.getStepOrderSub() != null) ? Math.toIntExact(ipInspection.getStepOrderSub()): 0),
                        acceptQty,
                        rejectQty,
                        BigDecimal.ZERO,
                        loginId,
                        currentDBDate,
                        false);
                }
    }

    public boolean isAllOpStepsAreCompletedForWO(List<GWorkOrderOperationSteps> operationStepsList) {
        boolean allOpStepsCompleted = true;
        List<WorkOrderOperationsResponseDTO> workOrderOperationsDTOList = new ArrayList<>();
        for (GWorkOrderOperationSteps opStep : operationStepsList) {
            WorkOrderOperationsResponseDTO workOrderOperationsDTO = new WorkOrderOperationsResponseDTO();
            copyProperties(opStep, workOrderOperationsDTO);
            workOrderOperationsDTOList.add(workOrderOperationsDTO);
        }

        for (WorkOrderOperationsResponseDTO opStep : workOrderOperationsDTOList) {
            if (!opStep.getOperationStatus().equals("C")) {
                if ("Y".equals(opStep.getAltOperation()) && opStep.getAlternateGrp() == null) {
                    //consider it as complete
                } else if ("Y".equals(opStep.getAltOperation()) && opStep.getAlternateGrp() != null
                        && shopFloorService.allSubStepsInAlternateGroupComplete(opStep, workOrderOperationsDTOList)) {
                    //consider it as complete
                } else {
                    allOpStepsCompleted = false;
                    break;
                }
            }
        }
        return allOpStepsCompleted;
    }
}
