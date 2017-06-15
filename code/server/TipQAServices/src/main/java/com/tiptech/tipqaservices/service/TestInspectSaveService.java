//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.TestInspectDAO;
import com.tiptech.tipqadatamodel.dao.ToolDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.SnCustomPopup;
import com.tiptech.tipqadatamodel.domain.SnDefectPopup;
import com.tiptech.tipqadatamodel.domain.SnTransHistTools;
import com.tiptech.tipqadatamodel.domain.SnTransSpecInstRel;
import com.tiptech.tipqadatamodel.dto.SnDefectPopupDTO;
import com.tiptech.tipqadatamodel.dto.SnProcRequestDTO;
import com.tiptech.tipqadatamodel.dto.SnProcResponseDTO;
import com.tiptech.tipqadatamodel.dto.SnTransSnDTO;
import com.tiptech.tipqadatamodel.dto.TestInspectComponentsDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.OperationCustomPopupDTO;
import com.tiptech.tipqaservices.dto.RecordToolUsageRequestDTO;
import com.tiptech.tipqaservices.dto.SpecInstructionsDTO;
import com.tiptech.tipqaservices.dto.TestInspectSaveRequestDTO;
import com.tiptech.tipqaservices.dto.TestInspectSaveResponseDTO;
import com.tiptech.tipqaservices.util.DebugUtility;
import java.math.BigDecimal;
import java.util.Date;
import java.util.List;
import static java.util.Objects.isNull;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class TestInspectSaveService {

    @Autowired
    TestInspectService testInspectService;
    
    @Autowired
    TestInspectValidateService testInspectValidateService;
    
    @Autowired
    SnProcService snProcService;
    
    @Autowired
    ToolUsageService toolUsageService;
    
    @Autowired
    NonconformanceDAO nonconformanceDAO;
    
    @Autowired
    WorkOrderDAO workOrderDAO;

    @Autowired
    MemoService memoService;
    
    @Autowired
    private BusinessUnitDAO businessUnitDAO;    

    @Autowired
    private ToolDAO toolDAO;

    @Autowired
    DateUtils dateUtils;
    
    @Autowired
    TestInspectDAO testInspectDAO;
    
    public TestInspectSaveResponseDTO saveTestInspect(TestInspectSaveRequestDTO requestDTO) throws Exception{

        TestInspectSaveResponseDTO responseDTO = new TestInspectSaveResponseDTO();
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(requestDTO.getBusinessUnit());
        boolean activateOutboundTestInsp = "T".equals(gBusinessUnit.getActivateOutboundTestInsp());
        
        boolean doOutbound = activateOutboundTestInsp && !requestDTO.isIsFailChain();  //Do not write G_HOST_TRANS outbound records if this is a fail chain test inspection record. 

        if(isNull(requestDTO)){
            throw new IllegalArgumentException(DebugUtility.objToString(requestDTO, TestInspectSaveRequestDTO.class));
        }

//        TestInspectValidationResponseDTO responseValidate = testInspectValidateService.validateTestInspect(requestDTO);
//        if (responseValidate.getValidated() == false) {
//            responseDTO.setMessage(responseValidate.getMessage());
//            responseDTO.setMessageType(responseValidate.getMessageType());
//            return responseDTO;
//        }

        SnProcRequestDTO snProcDTO = getSnProcRequest(requestDTO);
        setFailChainValues(requestDTO, responseDTO, snProcDTO); 
        SnProcResponseDTO procResponse;

        for (TestInspectComponentsDTO component : requestDTO.getComponents()) {
            snProcDTO.setDefectCode(component.getDefectCode());
            snProcDTO.setDefectQty(component.getDefectQty());
            snProcDTO.setComponentPart(component.getPartNumber());
            snProcDTO.setDesignate(component.getRefDesignator());
            snProcDTO.setCompVend(component.getSupplier());
            snProcDTO.setSiteCode(component.getSiteCode());
            snProcDTO.setHeatCode(component.getHeatCode());
            snProcDTO.setDateCode(component.getDateCode());
            snProcDTO.setLotCode(component.getLotCode());
            snProcDTO.setTraceCode(component.getTraceCode());
            snProcDTO.setOperator(component.getOperatorResponsible());

            procResponse = snProcService.executeSnProc(snProcDTO, doOutbound);
            if (procResponse.isIsSuccess()) {
                saveProcDetails(requestDTO, procResponse);
            } else {
                responseDTO.setMessage(procResponse.getMessage());
                responseDTO.setMessageType(procResponse.getMessageType());
                return responseDTO;
            }
            /** Intention is to write only one outbound record for an inspection */
            doOutbound = false; 
        }
        
//        if (requestDTO.isIsPass() == true) {
//            procResponse = snProcService.executeSnProc(snProcDTO, doOutbound);
//            if (procResponse.isIsSuccess()) {
//                saveProcDetails(requestDTO, procResponse);
//            } else {
//                responseDTO.setMessage(procResponse.getMessage());
//                responseDTO.setMessageType(procResponse.getMessageType());
//                return responseDTO;
//            }
//        } else {
//            for (TestInspectComponentsDTO component : requestDTO.getComponents()) {
//                snProcDTO.setDefectCode(component.getDefectCode());
//                snProcDTO.setDefectQty(component.getDefectQty());
//                snProcDTO.setComponentPart(component.getPartNumber());
//
//                procResponse = snProcService.executeSnProc(snProcDTO, doOutbound);
//                if (procResponse.isIsSuccess()) {
//                    saveProcDetails(requestDTO, procResponse);
//                } else {
//                    responseDTO.setMessage(procResponse.getMessage());
//                    responseDTO.setMessageType(procResponse.getMessageType());
//                    return responseDTO;
//                }
//                doOutbound = false;
//            }
//        }
        updateWoRoutingStep(requestDTO);
        return responseDTO;
    }

    public SnProcRequestDTO getSnProcRequest(TestInspectSaveRequestDTO requestDTO) {
        if (isNull(requestDTO)){
            throw new IllegalArgumentException(DebugUtility.objToString(requestDTO, TestInspectSaveRequestDTO.class));
        }
        
        SnProcRequestDTO snProcDTO = new SnProcRequestDTO();

        snProcDTO.setBusinessUnit(requestDTO.getBusinessUnit());
        snProcDTO.setOperationCode(requestDTO.getOperationCode());
        snProcDTO.setTransactionType("SNTI");
        snProcDTO.setStepOrder(requestDTO.getStepOrder());
        snProcDTO.setStepOrderSub(requestDTO.getStepOrderSub());
        snProcDTO.setWorkOrder(requestDTO.getWorkOrder());
        snProcDTO.setOpCodeRevision(testInspectValidateService.getOpCodeRevision(requestDTO));
        snProcDTO.setAttachmentGrp(requestDTO.getAttachmentGrp());
        snProcDTO.setIsAttachmentRevised(requestDTO.isIsAttachmentRevised());
        snProcDTO.setResultsMemo(requestDTO.getResultsMemo());
        snProcDTO.setFailureSn(requestDTO.getFailureSn());
        snProcDTO.setFailureGrouping(requestDTO.getFailureGrouping());
        snProcDTO.setFailureParent(requestDTO.getFailureParent());
        if (!isNull(requestDTO.getNcsn())) {
            snProcDTO.setNcsn(requestDTO.getNcsn());
            Nonconform nonconform = nonconformanceDAO.getNonconformance(requestDTO.getNcsn(), requestDTO.getBusinessUnit());
            if (nonconform != null) {
                snProcDTO.setNcnumber(nonconform.getNcnumber());
                snProcDTO.setNcSummary(nonconform.getNcSummary());
            }
        }

        snProcDTO.setWhoModified(requestDTO.getLoginId());
        snProcDTO.setWorkCenter(requestDTO.getWorkCenter());
        snProcDTO.setPartNumber(requestDTO.getPartNumber());
        snProcDTO.setPartRevision(requestDTO.getItemMasterPartRev());
        snProcDTO.setInspectionPartRev(requestDTO.getInspectionPartRev());
        snProcDTO.setOperator(requestDTO.getLoginId());
        snProcDTO.setLoginId(requestDTO.getLoginId());
        snProcDTO.setSnPopupType(requestDTO.getSnPopupType());
        snProcDTO.setCustomPopupRevision(requestDTO.getCustomPopupRevision());
		//InspectionQty maps to DateCodeQuantity.  InspectionQty is set by the client correctly for serialized an non serialized test inspections.  If for some reason the qty is null then use 1 because some quantity was inspected, not zero qty.
        snProcDTO.setDateCodeQuantity(requestDTO.getInspectionQty() != null ? requestDTO.getInspectionQty() : BigDecimal.ONE);  

        if (!isNull(requestDTO.getSelectedSerials())) {
            requestDTO.getSelectedSerials().stream().forEach((serialNum) -> {
                snProcDTO.getSerialnum().add(serialNum);
            });
        }
        
        snProcDTO.setAccepted(false);
        if (!isNull(requestDTO.getComponents())) {
            for(TestInspectComponentsDTO testInspectComponent : requestDTO.getComponents()) {
                if (testInspectComponent != null && ("0".equals(testInspectComponent.getDefectCode()))) {
                    snProcDTO.setAccepted(true);
                } else {
                    snProcDTO.setAccepted(false);
                }
            }
        }
        snProcDTO.setReinspect(requestDTO.getRetestInsp());  
        snProcDTO.setOpControlInspection("T");  //Test / Inspection always set this op controll inspection to T
        
        return snProcDTO;

          // Not used fields
          //  snProcDTO.setLotCode;
          //  snProcDTO.setHeatCode;
          //  snProcDTO.setDateCode;
          //  snProcDTO.setTraceCode;
          //  snProcDTO.setNcLetter;
          //  snProcDTO.setNcQtyNc;
          //  snProcDTO.setFromHost;

      }
    
    private void saveProcDetails(TestInspectSaveRequestDTO requestDTO, SnProcResponseDTO procResponse) throws Exception{
        if (isNull(requestDTO)){
            throw new IllegalArgumentException(DebugUtility.objToString(requestDTO, TestInspectSaveRequestDTO.class));
        }
        
        Date dateUsed = dateUtils.getCurrentDBDate();
        String userDept = "";
        AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(requestDTO.getLoginId(), requestDTO.getLoginId());
        if(!isNull(acIdsBum)) {
            userDept = acIdsBum.getDeptNum();
        }              
        
        
        for (SnTransSnDTO snTransSnDTO : procResponse.getSnTransSnDTOList() ) {
            if (!isNull(requestDTO.getToolNums()) && (requestDTO.getToolNums().size() > 0)) {
                SnTransHistTools snTransHistTools = new SnTransHistTools();
                snTransHistTools.setSnsn(snTransSnDTO.getSnTransHistSn());
                snTransHistTools.setBusinessUnit(requestDTO.getBusinessUnit());                

                RecordToolUsageRequestDTO req = new RecordToolUsageRequestDTO();
                req.setModuleSn(snTransSnDTO.getSnTransHistSn());
                req.setWhoModified(requestDTO.getLoginId());
                req.setLoginid(requestDTO.getLoginId());                
                req.setBusinessUnit(requestDTO.getBusinessUnit());
                req.setMasterBusinessUnit(requestDTO.getMasterBusinessUnit());
                req.setWorkOrder(requestDTO.getWorkOrder());
                req.setPartNumber(requestDTO.getPartNumber());
                req.setOperation(requestDTO.getOperationCode());
//                req.setFactoryCode(requestDTO.getFactoryCode());
//                req.setLocationCode(requestDTO.getLocation());
                req.setWorkCenter(requestDTO.getWorkCenter());
//                req.setProgramCode(ipInspection.getProgramCode());
//                req.setProject(ipInspection.getProject());
                req.setStepOrder(requestDTO.getStepOrder());
                req.setStepOrderSub(requestDTO.getStepOrderSub());
                req.setDeptNumber(userDept);
                req.setDateUsed(dateUsed);
                
                for (String toolNum : requestDTO.getToolNums()) {
                    snTransHistTools.setToolNum(toolNum);
                    toolDAO.saveToolUsage(snTransHistTools);
                    
                    req.setToolNum(toolNum);
                    toolUsageService.updateToolUsageSN(req);
                }
            }
            
            if (!isNull(requestDTO.getOperationCustomPopupDTO())) {
                saveOperationCustomPopup(snTransSnDTO.getSnTransHistSn(), requestDTO.getBusinessUnit(), requestDTO.getOperationCustomPopupDTO());
            } else if (requestDTO.getSnDefectPopupDTO() != null) {
                saveSnDefectPopup(snTransSnDTO.getSnTransHistSn(), requestDTO.getBusinessUnit(), requestDTO.getSnDefectPopupDTO());
            }
             
            if (!isNull(requestDTO.getSpecialInstructions())) {         
                saveSnTransSpecInstRel(snTransSnDTO.getSnTransHistSn(), snTransSnDTO.getRevision(), requestDTO.getBusinessUnit(), requestDTO.getSpecialInstructions());
            }

            if (requestDTO.getNcsn() != null) {
                Nonconform nonconform = nonconformanceDAO.getNonconformance(requestDTO.getNcsn(), requestDTO.getBusinessUnit());
                if ((nonconform != null) && (nonconform.getModLinkSn() == null || nonconform.getModLinkSn() == 0)) {
                    nonconform.setModLinkSn(snTransSnDTO.getSnTransHistSn());
                    nonconform.setModLinkFrom("SN");
                    nonconformanceDAO.updateNonconformance(nonconform);
                }
            }
        }           
    }
    
    private void updateWoRoutingStep(TestInspectSaveRequestDTO requestDTO) throws Exception {
        if(isNull(requestDTO)){
            throw new IllegalArgumentException(DebugUtility.objToString(requestDTO, TestInspectSaveRequestDTO.class));
        }
        if(StringHelper.isNullorEmpty(requestDTO.getWorkOrder()) ||
                StringHelper.isNullorEmpty(requestDTO.getBusinessUnit()) ||
                StringHelper.isNullorEmpty(requestDTO.getOperationCode()) ||
                requestDTO.getStepOrder() == null || requestDTO.getStepOrder() == 0 ||
                requestDTO.getStepOrderSub() == null || requestDTO.getStepOrderSub() == 0){
            return;
        }
        String workOrder = requestDTO.getWorkOrder();
        String businessUnit = requestDTO.getBusinessUnit();
        String operactionCode = requestDTO.getOperationCode();
        long stepOrder = requestDTO.getStepOrder();
        long stepOrderSub = requestDTO.getStepOrderSub();
        boolean updatedStep = false;

        GWorkOrders gWorkOrders = workOrderDAO.getGWorkOrder(workOrder, businessUnit);
        if(gWorkOrders != null){
            GWorkOrderOperationSteps gWorkOrderOperationSteps = workOrderDAO.getGWorkOrderOperationStep(workOrder, operactionCode, Long.toString(stepOrder), Long.toString(stepOrderSub),businessUnit, "");
            if(gWorkOrderOperationSteps != null){
                if("REL".equals(gWorkOrders.getWorkOrderStatus())){
                    gWorkOrders.setWorkOrderStatus("WIP");
                    workOrderDAO.saveGWorkOrders(gWorkOrders);
                }
                if(!requestDTO.getRetestInsp() && requestDTO.isIsPass()){
                    BigDecimal qtyInspected = ((requestDTO.getInspectionQty() != null) ? requestDTO.getInspectionQty() : BigDecimal.ZERO);
                    if (gWorkOrderOperationSteps.getQtyAccepted() != null) {
                        gWorkOrderOperationSteps.setQtyAccepted(gWorkOrderOperationSteps.getQtyAccepted().add(qtyInspected));
                    } else {
                        gWorkOrderOperationSteps.setQtyAccepted(qtyInspected);
                    }
                    updatedStep = true;
                }
                String newStatus = getNewOperationStatus(gWorkOrderOperationSteps, gWorkOrders.getOrderQty());
                if(!newStatus.equals(gWorkOrderOperationSteps.getOperationStatus())){
                    gWorkOrderOperationSteps.setOperationStatus(newStatus);
                    updatedStep = true;
                }

                if(updatedStep){
                    workOrderDAO.saveGWorkOrderOperationSteps(gWorkOrderOperationSteps);
                }
            }
        }
    }
    
    private String getNewOperationStatus(GWorkOrderOperationSteps operationStep, BigDecimal orderQty) {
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
    

    public void saveOperationCustomPopup(long snsn, String businessUnit, OperationCustomPopupDTO popupDTO){
        SnCustomPopup customPopup = new SnCustomPopup();
        customPopup.setSnsn(snsn);
        customPopup.setBusinessUnit(businessUnit);
        if(popupDTO.getDecimalFields().size() == 10){
            customPopup.setField1(popupDTO.getDecimalFields().get(0));
            customPopup.setField2(popupDTO.getDecimalFields().get(1));
            customPopup.setField3(popupDTO.getDecimalFields().get(2));
            customPopup.setField4(popupDTO.getDecimalFields().get(3));
            customPopup.setField5(popupDTO.getDecimalFields().get(4));
            customPopup.setField6(popupDTO.getDecimalFields().get(5));
            customPopup.setField7(popupDTO.getDecimalFields().get(6));
            customPopup.setField8(popupDTO.getDecimalFields().get(7));
            customPopup.setField9(popupDTO.getDecimalFields().get(8));
            customPopup.setField10(popupDTO.getDecimalFields().get(9));
        }
        if(popupDTO.getStringFields().size() == 10){
            customPopup.setField11(popupDTO.getStringFields().get(0));
            customPopup.setField12(popupDTO.getStringFields().get(1));
            customPopup.setField13(popupDTO.getStringFields().get(2));
            customPopup.setField14(popupDTO.getStringFields().get(3));
            customPopup.setField15(popupDTO.getStringFields().get(4));
            customPopup.setField16(popupDTO.getStringFields().get(5));
            customPopup.setField17(popupDTO.getStringFields().get(6));
            customPopup.setField18(popupDTO.getStringFields().get(7));
            customPopup.setField19(popupDTO.getStringFields().get(8));
            customPopup.setField20(popupDTO.getStringFields().get(9));
        }
        testInspectDAO.saveSnCustomPopup(customPopup); 
    }
    
    public void saveSnDefectPopup(long snsn, String businessUnit, SnDefectPopupDTO popupDTO){
        SnDefectPopup snDefectPopup = new SnDefectPopup();
        long mtsn = memoService.saveMemo("SN", businessUnit, popupDTO.getNotes(), 0L);
        snDefectPopup.setNotesMtsn(mtsn);
        snDefectPopup.setSnsn(snsn);
        snDefectPopup.setBusinessUnit(businessUnit);
        snDefectPopup.setChamber(popupDTO.getChamber());
        snDefectPopup.setChannel(popupDTO.getChannel());
        snDefectPopup.setCycle(popupDTO.getCycle());
        snDefectPopup.setStation(popupDTO.getStation());
        snDefectPopup.setSystem(popupDTO.getSystem());
        snDefectPopup.setTemp(popupDTO.getTemp());
        snDefectPopup.setTestSet(popupDTO.getTestSet());
        snDefectPopup.setVib(popupDTO.getVib());
        snDefectPopup.setVoltage(popupDTO.getVoltage());
        testInspectDAO.saveSnDefectPopup(snDefectPopup);
    }
        
    public void saveSnTransSpecInstRel(long snsn, long snrev, String businessUnit, List<SpecInstructionsDTO> specialInstructions){
        SnTransSpecInstRel snTransSpecInstRel = null;
        for (SpecInstructionsDTO dto : specialInstructions){
             snTransSpecInstRel = new SnTransSpecInstRel();
             snTransSpecInstRel.setSnsn(snsn);
             snTransSpecInstRel.setSnrev(snrev);
             snTransSpecInstRel.setBusinessUnit(businessUnit);
             snTransSpecInstRel.setSpecInstSn(dto.getSpecInstSn());
             snTransSpecInstRel.setSpecInstRev(dto.getSpecInstRev());
             testInspectDAO.saveSnTransSpecInstRel(snTransSpecInstRel); 
        }
    }
    
    private void setFailChainValues(TestInspectSaveRequestDTO requestDTO, TestInspectSaveResponseDTO responseDTO, SnProcRequestDTO snProcDTO) {
        if(isNull(requestDTO)){
            throw new IllegalArgumentException(DebugUtility.objToString(requestDTO, TestInspectSaveRequestDTO.class));
        }
        if(isNull(responseDTO)){
            throw new IllegalArgumentException(DebugUtility.objToString(responseDTO, TestInspectSaveResponseDTO.class));
        }
        if(isNull(snProcDTO)){
            throw new IllegalArgumentException(DebugUtility.objToString(snProcDTO, SnProcRequestDTO.class));
        }
        
        if(requestDTO.isNeedsFailChain() && !requestDTO.isIsFailChain()) {
            Long failureSn = snProcService.getNextFailureSn(requestDTO.getBusinessUnit());
            responseDTO.setFailureSn(failureSn);
            snProcDTO.setFailureSn(failureSn);
            responseDTO.setFailureGrouping(failureSn);
            snProcDTO.setFailureGrouping(failureSn);
            snProcDTO.setFailureParent(0L);
        } else if(requestDTO.isIsFailChain()) {
            Long failureSn = snProcService.getNextFailureSn(requestDTO.getBusinessUnit());
            responseDTO.setFailureSn(failureSn);
            snProcDTO.setFailureSn(failureSn);
            responseDTO.setFailureGrouping(requestDTO.getFailureGrouping());
            snProcDTO.setFailureGrouping(requestDTO.getFailureGrouping());
            snProcDTO.setFailureParent(requestDTO.getFailureParent());
        }
    }
}
