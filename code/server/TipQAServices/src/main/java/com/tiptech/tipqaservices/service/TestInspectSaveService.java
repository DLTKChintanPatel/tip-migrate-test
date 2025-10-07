// LINT_TAG 18955C21EBF4AADD53B406BFDFD1F5C69C890C8FF2E0C9F6F8B313AEA129AC56
//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.SnProcDAO;
import com.tiptech.tipqadatamodel.dao.TestInspectDAO;
import com.tiptech.tipqadatamodel.dao.ToolDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderOperationStepsDAO;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.SnCustomPopup;
import com.tiptech.tipqadatamodel.domain.SnDefectPopup;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.SnTransCurr;
import com.tiptech.tipqadatamodel.domain.SnTransCurrAudit;
import com.tiptech.tipqadatamodel.domain.SnTransHist;
import com.tiptech.tipqadatamodel.domain.SnTransHistAudit;
import com.tiptech.tipqadatamodel.domain.SnTransHistTools;
import com.tiptech.tipqadatamodel.domain.SnTransSpecInstRel;
import com.tiptech.tipqadatamodel.dto.SnDefectPopupDTO;
import com.tiptech.tipqadatamodel.dto.SnProcRequestDTO;
import com.tiptech.tipqadatamodel.dto.SnProcResponseDTO;
import com.tiptech.tipqadatamodel.dto.SnTransSnDTO;
import com.tiptech.tipqadatamodel.dto.TestInspectComponentsDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import static com.tiptech.tipqadatamodel.util.ListUtils.isListNullOrEmpty;

import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.GetGSerialAssignRecordsRequestDTO;
import com.tiptech.tipqaservices.dto.GetGSerialAssignRecordsResponseDTO;
import com.tiptech.tipqaservices.dto.OperationCustomPopupDTO;
import com.tiptech.tipqaservices.dto.RecordToolUsageRequestDTO;
import com.tiptech.tipqaservices.dto.SpecInstructionsDTO;
import com.tiptech.tipqaservices.dto.TestInspectSaveRequestDTO;
import com.tiptech.tipqaservices.dto.TestInspectSaveResponseDTO;
import com.tiptech.tipqaservices.service.utils.InspectionUtilService;
import com.tiptech.tipqaservices.util.DebugUtility;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.lang.reflect.InvocationTargetException;
import java.math.BigDecimal;
import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "TestInspectSaveService")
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

    @Autowired
    InspectionUtilService inspectionUtilService;

    @Autowired
    CustomDataCaptureService customDataCaptureService;

    @Autowired
    WorkOrderService workOrderService;

    @Autowired
    private WorkOrderOperationStepsDAO workOrderOperationStepsDAO;

    @Autowired
    private SnProcDAO snProcDAO;

    public TestInspectSaveResponseDTO saveTestInspect(TestInspectSaveRequestDTO requestDTO) throws Exception{

        TestInspectSaveResponseDTO responseDTO = new TestInspectSaveResponseDTO();
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(requestDTO.getBusinessUnit());
        boolean activateOutboundTestInsp = "T".equals(gBusinessUnit.getActivateOutboundTestInsp());
        GWorkOrders gWorkOrder = workOrderDAO.getGWorkOrder(requestDTO.getWorkOrder(), requestDTO.getBusinessUnit());
        GWorkOrderOperationSteps gWorkOrderOperationStepsOld = workOrderOperationStepsDAO.getWOOperationStepsRecord(
                requestDTO.getWorkOrder(), isNull(gWorkOrder.getRouteRev()) ? 0 : gWorkOrder.getRouteRev(),
                requestDTO.getOperationCode(), isNull(requestDTO.getStepOrder()) ? 0 : requestDTO.getStepOrder(),
                isNull(requestDTO.getStepOrderSub()) ? 0 : requestDTO.getStepOrderSub(), requestDTO.getBusinessUnit());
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

        //Calculate inspection quantity before writing into SN_TRANS_HIST table
        BigDecimal inspectionQtyToAddOrRemove = snProcService.quantityToAddOrRemove(
        requestDTO.getWorkOrder(),
        requestDTO.getOperationCode(),
        ((requestDTO.getStepOrder() != null) ? requestDTO.getStepOrder(): 0),
        ((requestDTO.getStepOrderSub() != null) ? requestDTO.getStepOrderSub(): 0),
        requestDTO.getSelectedSerials(),
        requestDTO.getBusinessUnit(),
        requestDTO.isIsPass());


        // Validate serial numbers for serialized parts
        if (requestDTO.getSelectedSerials() == null || requestDTO.getSelectedSerials().isEmpty()) {
            GWorkOrders workOrder = workOrderDAO.getGWorkOrder(requestDTO.getWorkOrder(), requestDTO.getBusinessUnit());
            if (workOrder != null && workOrder.getPartNumber() != null) {
                com.tiptech.tipqadatamodel.dao.ItemMasterDAO itemMasterDAO = new com.tiptech.tipqadatamodel.dao.ItemMasterDAO();
                com.tiptech.tipqadatamodel.domain.GItemMaster itemMaster = itemMasterDAO.getItemMaster(
                    workOrder.getPartNumber(), requestDTO.getBusinessUnit());
                if (itemMaster != null && "T".equals(itemMaster.getTraceBySerialNumber())) {
                    responseDTO.setMessage("Serial number(s) are required for serialized part: " + workOrder.getPartNumber());
                    responseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return responseDTO;
                }
            }
        }

        SnProcRequestDTO snProcDTO = getSnProcRequest(requestDTO);
        setFailChainValues(requestDTO, responseDTO, snProcDTO);
        SnProcResponseDTO procResponse = null;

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
            snProcDTO.setOperator(requestDTO.getOperator());

            procResponse = snProcService.executeSnProc(snProcDTO, doOutbound, false);
            if (procResponse != null && procResponse.isIsSuccess()) {
                saveProcDetails(requestDTO, procResponse);
            } else if (procResponse != null) {
                responseDTO.setMessage(procResponse.getMessage() != null ? procResponse.getMessage() : "Error occurred during test inspection processing");
                responseDTO.setMessageType(procResponse.getMessageType() != null ? procResponse.getMessageType() : EnumTypes.MESSAGE_TYPE.ERROR);
                return responseDTO;
            } else {
                responseDTO.setMessage("No response received from test inspection processing");
                responseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return responseDTO;
            }
            /** Intention is to write only one outbound record for an inspection */
            doOutbound = false;
        }



        //Save Custom Elements Data(not traditional custom popup)
//        if(procResponse != null && procResponse.getSnTransSnDTOList() != null && !procResponse.getSnTransSnDTOList().isEmpty()){
//            List<SnTransSnDTO> snTransRecords = procResponse.getSnTransSnDTOList();
//            List<CustomElementDataDTO> customElementData = requestDTO.getCustomElementsData();
//            for(int i =0; i<snTransRecords.size(); i++){
//                customDataCaptureService.saveCustomElementData(customElementData, requestDTO.getLoginId(), snTransRecords.get(i).getSnTransHistSn());
//            }
//        }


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
        if(requestDTO.getSelectedSerials() == null || requestDTO.getSelectedSerials().isEmpty()){
            if(inspectionQtyToAddOrRemove.equals(BigDecimal.ONE)){
                inspectionQtyToAddOrRemove = requestDTO.getInspectionQty();
            }
            else if(inspectionQtyToAddOrRemove.equals(BigDecimal.ZERO)){
                inspectionQtyToAddOrRemove = BigDecimal.ZERO;
            }
            else if(inspectionQtyToAddOrRemove.equals((BigDecimal.ZERO).subtract(BigDecimal.ONE))){
                inspectionQtyToAddOrRemove = BigDecimal.ZERO.subtract(requestDTO.getInspectionQty());
            }
        }
        Date currentDBDate = dateUtils.getCurrentUTCDate();

        //if not a re-inspection or
        // a re-inspection and not an NC linked sn-test inpection exists (any record with ncn > 0 in sn_trans_hist)
        // NC will be the owner and will updateRelation the qty in WO Operation
        requestDTO.setRetestInsp(snProcDTO.getReinspect());
        boolean updateQty = (requestDTO.isIsPass() && !requestDTO.getRetestInsp())
                || (!requestDTO.isIsPass() && requestDTO.getRetestInsp())
                || (requestDTO.isIsPass() && requestDTO.getRetestInsp() && !testInspectDAO.isNcLinkedSnTestInsp(requestDTO.getBusinessUnit(),
                                                        !isListNullOrEmpty(requestDTO.getSelectedSerials()) ? requestDTO.getSelectedSerials().get(0) : null,
                                                        requestDTO.getPartNumber(),
                                                        requestDTO.getWorkOrder(),
                                                        requestDTO.getOperationCode(),
                                                        requestDTO.getStepOrder(),
                                                        requestDTO.getStepOrderSub()));

        BigDecimal scrapSerialCount = BigDecimal.ZERO;
        if(requestDTO.isFromSFE()) {
            GetGSerialAssignRecordsRequestDTO gSerialAssignRecordsRequestDTO = new GetGSerialAssignRecordsRequestDTO();
            gSerialAssignRecordsRequestDTO.setWorkOrder(requestDTO.getWorkOrder());
            gSerialAssignRecordsRequestDTO.setBusinessUnit(requestDTO.getBusinessUnit());
            gSerialAssignRecordsRequestDTO.setOperation(requestDTO.getOperationCode());
            gSerialAssignRecordsRequestDTO.setStepOrder(requestDTO.getStepOrder());
            gSerialAssignRecordsRequestDTO.setSubStepOrder(requestDTO.getStepOrderSub());
            gSerialAssignRecordsRequestDTO.setControlMfg(requestDTO.getControlMfg());
            GetGSerialAssignRecordsResponseDTO gSerialAssignRecordsResponseDTO = workOrderService.getGSerialAssignRecords(gSerialAssignRecordsRequestDTO);
            if (gSerialAssignRecordsResponseDTO.isSerializedWorkOrder() && !isNull(gSerialAssignRecordsResponseDTO.getgSerialAssignList()) && !gSerialAssignRecordsResponseDTO.getgSerialAssignList().isEmpty()) {
                for (GSerialAssign serial : gSerialAssignRecordsResponseDTO.getgSerialAssignList()) {
                    if (serial.isIsScrapped()) {
                        scrapSerialCount = scrapSerialCount.add(BigDecimal.ONE);
                    }
                }
            }
        }

        String wocvMsg = inspectionUtilService.updateWOAndWOOperationStepRecords(
                requestDTO.getWorkOrder(),
                requestDTO.getBusinessUnit(),
                ((requestDTO.getMasterBusinessUnit() != null) ? requestDTO.getMasterBusinessUnit(): ""),
                requestDTO.getOperationCode(),
                ((requestDTO.getStepOrder() != null) ? Math.toIntExact(requestDTO.getStepOrder()): 0),
                ((requestDTO.getStepOrderSub() != null) ? Math.toIntExact(requestDTO.getStepOrderSub()): 0),
                updateQty,
                inspectionQtyToAddOrRemove,
                BigDecimal.ZERO,    //No need to update scrap qty from T/I. Linked NC is responsible to update the scrap serial
                requestDTO.getLoginId(),
                currentDBDate,
                BigDecimal.ZERO,
                BigDecimal.ZERO,
                false,
                false,
                scrapSerialCount);
        responseDTO.setWoCloseVerificationMsg(wocvMsg);
        if (requestDTO.isFromSFE() && StringHelper.isNullorEmpty(wocvMsg)) {
            List<GWorkOrderOperationSteps> gWorkOrderOperationStepsList = workOrderDAO.getOrderedGWorkOrderOperationSteps(requestDTO.getWorkOrder(),
                    null, null, null, requestDTO.getBusinessUnit(), "");
            boolean allOpStepsCompleted = inspectionUtilService.isAllOpStepsAreCompletedForWO(gWorkOrderOperationStepsList);
            responseDTO.setAllOpStepsCompleted(allOpStepsCompleted);
            updateSnTransCurrAndTransHist(gWorkOrderOperationStepsList, requestDTO, gWorkOrderOperationStepsOld, procResponse);
        }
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
        snProcDTO.setOpcodeRevision(testInspectValidateService.getOpCodeRevision(requestDTO));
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
            snProcDTO.getSerialnum().addAll(requestDTO.getSelectedSerials());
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
        snProcDTO.setFromTestInspectScreen(true);
        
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
        
        Date dateUsed = dateUtils.getCurrentUTCDate();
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
            
            if (!isNull(requestDTO.getOperationCustomPopupDTO()) &&(requestDTO.getOperationCustomPopupDTO().getDecimalFields().size() > 0  || requestDTO.getOperationCustomPopupDTO().getStringFields().size() > 0)) {
                saveOperationCustomPopup(snTransSnDTO.getSnTransHistSn(), requestDTO.getBusinessUnit(), requestDTO.getOperationCustomPopupDTO());
            } else if (requestDTO.getSnDefectPopupDTO() != null && requestDTO.getSnDefectPopupDTO().getSnsn() != 0) {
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
             snTransSpecInstRel.setOrgGusinessUnit(businessUnit);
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

    private void updateSnTransCurrAndTransHist(List<GWorkOrderOperationSteps> gWorkOrderOperationStepsList, TestInspectSaveRequestDTO requestDTO, GWorkOrderOperationSteps gWorkOrderOperationStepsOld, SnProcResponseDTO procResponse) throws InvocationTargetException, InstantiationException, IllegalAccessException, NoSuchMethodException {
        if (isNull(procResponse) || ListUtils.isListNullOrEmpty(procResponse.getSnTransSnDTOList())) {
            return;
        }
        GWorkOrderOperationSteps opStepFromRequest = gWorkOrderOperationStepsList.stream().filter(opStep -> opStep.getOperationCode().equals(requestDTO.getOperationCode()
        ) && opStep.getStepOrder() == requestDTO.getStepOrder() && opStep.getStepOrderSub() == requestDTO.getStepOrderSub()).findAny().orElse(null);
        if (!isNull(opStepFromRequest) && !gWorkOrderOperationStepsOld.getOperationStatus().equals(opStepFromRequest.getOperationStatus())
                && "C".equals(opStepFromRequest.getOperationStatus())) {
            SnSetup snSetup = snProcDAO.getSnSetup(requestDTO.getBusinessUnit());
            List<SnTransCurr> snTransCurrList = snProcDAO.getSnTransCurrList(procResponse.getSnTransSnDTOList().stream().map(snTransCurrInfo -> snTransCurrInfo.getSnTransCurrSn()).collect(Collectors.toList()),
                    requestDTO.getBusinessUnit());
            List<SnTransHist> snTransHistList = snProcDAO.getSnTransHistList(procResponse.getSnTransSnDTOList().stream().map(snTransCurrInfo -> snTransCurrInfo.getSnTransHistSn()).collect(Collectors.toList()),
                    requestDTO.getBusinessUnit());
            GWorkOrderOperationSteps nextOp = gWorkOrderOperationStepsList.stream().filter(operationStep -> Arrays.asList("S", "W").contains(operationStep.getOperationStatus())
                    && (!"P".equals(operationStep.getLaunchExternalType()))
                    && (!operationStep.getOperationCode().equals(opStepFromRequest.getOperationCode())
                    || operationStep.getStepOrder() != opStepFromRequest.getStepOrder()
                    || operationStep.getStepOrderSub() != opStepFromRequest.getStepOrderSub())).findFirst().orElse(null);
            String nextOpCode = isNull(nextOp) ? null : nextOp.getOperationCode();
            long nextStepOrder = isNull(nextOp) ? 0 : nextOp.getStepOrder();
            long nextStepOrderSub = isNull(nextOp) ? 0 : nextOp.getStepOrderSub();
            String nextWorkCenter = isNull(nextOp) ? null : nextOp.getWorkCenter();
            for (SnTransCurr snTransCurr: snTransCurrList) {
                snTransCurr.setNextOperation(nextOpCode);
                snTransCurr.setNextOperationStepOrder(nextStepOrder);
                snTransCurr.setNextOperationStepOrderSub(nextStepOrderSub);
                snTransCurr.setNextWorkCenter(nextWorkCenter);
                snTransCurr.setRevision(snTransCurr.getRevision() + 1);
                snTransCurr.setWhoModified(requestDTO.getLoginId());
                snTransCurr.setDateModified(dateUtils.getCurrentUTCDate());
            }
            for (SnTransHist snTransHist: snTransHistList) {
                snTransHist.setNextOperation(nextOpCode);
                snTransHist.setNextOperationStepOrder(nextStepOrder);
                snTransHist.setNextOperationStepOrderSub(nextStepOrderSub);
                snTransHist.setNextWorkCenter(nextWorkCenter);
                snTransHist.setRevision(snTransHist.getRevision() + 1);
                snTransHist.setWhoModified(requestDTO.getLoginId());
                snTransHist.setDateModified(dateUtils.getCurrentUTCDate());
            }
            snProcDAO.saveOrUpdateWithAudit(snTransCurrList, false, SnTransCurrAudit.class);
            snProcDAO.saveOrUpdateWithAudit(snTransHistList, false, SnTransHistAudit.class);
        }
    }
}
