// LINT_TAG C30D2A4CD4036885335FF27E55D1F33D61676F905A40A7C973F3EF7EC9324589
//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.DefectCodesDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.ItemMasterHoldDAO;
import com.tiptech.tipqadatamodel.dao.OperationDAO;
import com.tiptech.tipqadatamodel.dao.SerialReworkOrScrapDAO;
import com.tiptech.tipqadatamodel.dao.SnSetupDAO;
import com.tiptech.tipqadatamodel.dao.TestInspectValidationDAO;
import com.tiptech.tipqadatamodel.dao.WOStatusDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GItemMasterHold;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;
import com.tiptech.tipqadatamodel.dto.TestInspectComponentsDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationsListResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationsResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.DefectCodeDTO;
import com.tiptech.tipqaservices.dto.SerialReworkScrapRequestDTO;
import com.tiptech.tipqaservices.dto.SerialReworkScrapResponseDTO;
import com.tiptech.tipqaservices.dto.TestInspectValidationDTO;
import com.tiptech.tipqaservices.dto.TestInspectValidationRequestDTO;
import com.tiptech.tipqaservices.dto.TestInspectValidationResponseDTO;
import com.tiptech.tipqaservices.enums.ValidationType;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.sql.SQLException;
import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import static java.util.Objects.isNull;

@Service(value = "TestInspectValidateService")
@Scope("singleton")
public class TestInspectValidateService {

    final static Logger logger = LogManager.getLogger(TestInspectValidateService.class);

    @Autowired
    SnSetupDAO snSetupDAO;

    @Autowired
    WorkOrderDAO workOrderDAO;

    @Autowired
    ItemMasterHoldDAO itemMasterHoldDAO;

    @Autowired
    SerialReworkOrScrapDAO serialReworkOrScrapDAO;

    @Autowired
    BusinessUnitDAO businessUnitDAO;

    @Autowired
    ItemDAO itemDAO;

    @Autowired
    TestInspectValidationDAO testInspectValidationDAO;

    @Autowired
    DefectCodesDAO defectCodesDAO;

    @Autowired
    OperationDAO operationDAO;

    @Autowired
    ValidationService validationService;

    @Autowired
    TestInspectService testInspectService;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private WOStatusDAO woStatusDAO;

    public TestInspectValidationResponseDTO validateTestInspect(TestInspectValidationRequestDTO requestDTO) throws SQLException {
        if(isNull(requestDTO) || isNull(requestDTO.getToolNums())) {
            throw new IllegalArgumentException(objToString(requestDTO, TestInspectValidationRequestDTO.class));
        }
        TestInspectValidationResponseDTO response = new TestInspectValidationResponseDTO();
        response.setValidated(false);
        response.setAskToContinue(false);
        response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        StringBuilder message = new StringBuilder(2048);
        boolean isSuccessful = true;

        SnSetupDTO snSetup = snSetupDAO.getSnSetup(requestDTO.getBusinessUnit());
        List<String> businessUnits = businessUnitService.getBusinessUnitList(requestDTO.getBusinessUnit());

        // long iOpCodeRevision = getOpCodeRevision(requestDTO); Not used yet.
        // ToDo: Add Exclusion: not implementing this yet
        // If OperationCode > '' and BU.InterfaceType = 'DELTEK' and ActivateOutboundIpInspect then ...
        //  Check.. GET_OPERATION_CONTROL(_FROM_HIST)
        if(requestDTO.getSelectedSerials() != null && !requestDTO.getSelectedSerials().isEmpty() && !requestDTO.getSkipRetestValidation() && !isNull(requestDTO.getRetestInsp()) && requestDTO.getRetestInsp() && "T".equals(snSetup.getWarnIfRetestInsp())) {
            // Add warning that this is a retest - mcRetestWarning - yes/no continue?
            response.setAskToContinue(true);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage("RETEST_INSPECTION_WARNING");
            return response;
        }

        if(!isNull(requestDTO.getOperationCustomPopupDTO())) {
            if(!isNull(requestDTO.getOperationCustomPopupDTO().getDecimalFields()) && !isNull(requestDTO.getOperationCustomPopupDTO().getDecimalFieldsEnableStatus())) {
                int size = requestDTO.getOperationCustomPopupDTO().getDecimalFields().size();
                if(size == requestDTO.getOperationCustomPopupDTO().getDecimalFieldsEnableStatus().size()) {
                    for(int i = 0; i < size && isSuccessful; i++) {
                        if((isNull(requestDTO.getOperationCustomPopupDTO().getDecimalFields().get(i))) && "R".equals(requestDTO.getOperationCustomPopupDTO().getDecimalFieldsEnableStatus().get(i))) {
                            isSuccessful = false;
                            message.append("Missing required Custom Popup Numeric fields.\n");
                        }
                    }
                } else {
                    isSuccessful = false;
                    message.append("Number of decimal fields and enable statuses do not match.\n");
                }
            }
            if(isSuccessful && !isNull(requestDTO.getOperationCustomPopupDTO().getStringFields()) && !isNull(requestDTO.getOperationCustomPopupDTO().getStringFieldsEnableStatus())) {
                int size = requestDTO.getOperationCustomPopupDTO().getStringFields().size();
                if(size == requestDTO.getOperationCustomPopupDTO().getStringFieldsEnableStatus().size()) {
                    for(int i = 0; i < size && isSuccessful; i++) {
                        if((isNullorEmpty(requestDTO.getOperationCustomPopupDTO().getStringFields().get(i))) && "R".equals(requestDTO.getOperationCustomPopupDTO().getStringFieldsEnableStatus().get(i))) {
                            isSuccessful = false;
                            message.append("Missing required Custom Popup String fields.\n");
                        }
                    }
                } else {
                    isSuccessful = false;
                    message.append("Number of decimal fields and enable statuses do not match.\n");
                }
            }
        }

        if(isSuccessful) {
            GItemMasterHold gItemMasterHold = itemMasterHoldDAO.getItemMasterOnHold(requestDTO.getPartNumber(), businessUnits);
            if(gItemMasterHold != null) {
                isSuccessful = false;
                message.append("Cannot perform a Test / Inspection using a Part Number that is on Hold.\n");
            }
        }

        // Now for each requestDTO.serialNum we need to see if it's scrapped
        if(isSuccessful && (requestDTO.getSelectedSerials() != null && !requestDTO.getSelectedSerials().isEmpty())) {
            if(!isNull(requestDTO.getFromIframe()) && !requestDTO.getFromIframe()) {
                SerialReworkScrapRequestDTO serialScrapDestroyedRequestDTO = new SerialReworkScrapRequestDTO();
                serialScrapDestroyedRequestDTO.setBusinessUnit(requestDTO.getBusinessUnit());
                serialScrapDestroyedRequestDTO.setOperation(requestDTO.getOperationCode());
                serialScrapDestroyedRequestDTO.setPartNumber(requestDTO.getPartNumber());
                serialScrapDestroyedRequestDTO.setSerialNums(requestDTO.getSelectedSerials());
                serialScrapDestroyedRequestDTO.setStepOrder(requestDTO.getStepOrder());
                serialScrapDestroyedRequestDTO.setStepOrderSub(requestDTO.getStepOrderSub());
                SerialReworkScrapResponseDTO serialScrapDestroyedResponseDTO = testInspectService.getSerialDestroyedOrScrap(serialScrapDestroyedRequestDTO);
                if(!isNull(serialScrapDestroyedResponseDTO.getSerialNumberList()) && !serialScrapDestroyedResponseDTO.getSerialNumberList().isEmpty()) {
                    isSuccessful = false;
                    response.setFailedSerialNumList(serialScrapDestroyedResponseDTO.getSerialNumberList());
                    message.append("SERIAL_NUM_CANNOT_BE_TRANSACTED");
                }
            } else {
                for(String aSerialNum : requestDTO.getSelectedSerials()) {
                    Boolean isScrap = serialReworkOrScrapDAO.getSerialIsScrapped(snSetup.getDfltScrapOpCode(), requestDTO.getBusinessUnit(), requestDTO.getPartNumber(), aSerialNum, snSetup.getSnUniqueOrSnPn());
                    if(isScrap) {
                        isSuccessful = false;
                        message.append("Cannot perform a Test / Inspection for this Serial Number / Part Number combination ( ").append(requestDTO.getPartNumber()).append(" / ").append(aSerialNum).append(" ) as it has been scrapped.\n");
                    }
                }
            }
        }

        List<DefectCodeDTO> defectCodeList = getDefectCodeList(requestDTO.getBusinessUnit(), requestDTO.getMasterBusinessUnit(), requestDTO.getComponents());
        if(isSuccessful && (requestDTO.isIsMultipleDefect() || "F".equals(snSetup.getDisableCompDetails()) || "T".equals(snSetup.getForceCompDetailsByDefect())
                || "T".equals(snSetup.getReqCnfmDfctInfo()) || defectCodeList.size() < 1 || "T".equals(defectCodeList.get(0).getComponentDefect()))) {
            TestInspectValidationDTO validateDTO = validComponentDetails(snSetup, requestDTO.getBusinessUnit(),
                    requestDTO.getMasterBusinessUnit(), requestDTO.getComponents(), defectCodeList, !requestDTO.isIsPass(),
                    requestDTO.getSkipPartValidation(), requestDTO.getSkipSupplierValidation());
            if(!validateDTO.getIsSuccessful()) {
                response.setFailedFields(validateDTO.getFailedFields());
                response.setValidationTypeOfFailure(validateDTO.getValidationTypeOfFailure());
                message.append(validateDTO.getMessage());
                isSuccessful = false;
            }
        }

        if(isSuccessful) {
            GOperation gOperation;
            if (!isNull(requestDTO.getGOperationHistPk())) {
                gOperation = operationDAO.getOperationByHist(requestDTO.getGOperationHistPk());
            } else {
                gOperation = operationDAO.getOperation(requestDTO.getOperationCode(), requestDTO.getPlanNumber(), requestDTO.getPlanRevision(), businessUnits);
                if (gOperation == null) { // then common operation
                    gOperation = operationDAO.getOperation(requestDTO.getOperationCode(), businessUnits);
                }
            }
            if(("T".equals(gOperation.getReqToolUsage())) && (!"N".equals(snSetup.getToolNumbersEntered())) && (requestDTO.getToolNums().size() < gOperation.getMinToolsRequired())) {
                message.append("Warning. The Test / Inspection does not have the minimum number of tools recorded as required by the Operation Code (").append(gOperation.getMinToolsRequired()).append(" tools are required). \n");
                if("P".equals(snSetup.getToolNumbersEntered())) {
                    isSuccessful = false;
                    response.setToolsValidationFail(true);
                } else {
                    response.setAskToContinue(true);
                    response.setToolsValidationFail(true);
                }
            }
        }

        if(isSuccessful && "T".equals(snSetup.getShowInspectionPartRev()) && isNullorEmpty(requestDTO.getInspectionPartRev())) {
                isSuccessful = false;
            message.append("Please enter a valid Inspection Part Revision before continuing. \n");
        }

        if(isSuccessful) {
            GItemMaster itemMaster = itemDAO.getItemMaster(requestDTO.getPartNumber(), businessUnits);
            GOperation gOperation;
            if (requestDTO.getGOperationHistPk() != null && requestDTO.getGOperationHistPk() != 0) {
                gOperation = operationDAO.getOperationByHist(requestDTO.getGOperationHistPk());
            } else {
                // For safety, though it should not come here if data are not corrupted and request param pass the histPk
                gOperation = operationDAO.getOperation(requestDTO.getOperationCode(), requestDTO.getPlanNumber(), requestDTO.getPlanRevision(), businessUnits);
                if(gOperation == null) { // then common operation
                    gOperation = operationDAO.getOperation(requestDTO.getOperationCode(), businessUnits);
                }
            }
            //check it's a Non serialized and the param is on
            if(itemMaster != null && "F".equals(itemMaster.getTraceBySerialNumber()) && "T".equals(gOperation.getPreventIfPriorIncomplete())) {
                GWorkOrders record = woStatusDAO.getWorkOrderStatusRecord(requestDTO.getWorkOrder(), requestDTO.getBusinessUnit());
                WorkOrderOperationsListResponseDTO operationList = workOrderDAO.getWorkOrderOperationsList(requestDTO.getWorkOrder(), requestDTO.getBusinessUnit(), businessUnits, record.getRouteRev(), false);
                int prevInspQty = 0;
                for(WorkOrderOperationsResponseDTO workOrderOperation : operationList.getWorkOrderOperationsList()) {
                    if(!requestDTO.getOperationCode().equals(workOrderOperation.getOperationCode())) {
                        prevInspQty = prevInspQty + workOrderOperation.getQtyAccepted().intValueExact();
                    } else {
                        break;
                    }
                }
                if(prevInspQty != 0 && requestDTO.getInspectionQty().intValueExact() > prevInspQty) {
                    isSuccessful = false;
                    message.append(" One or more prior operation steps (Data) have not been completed for this Non-Serialized Work Order. This Operation Code does not allow out of sequence work until all prior operations are complete.\n");
                }
            }
        }

        // Perform some checks only if it's a failure/defect
        if(isSuccessful && !requestDTO.isIsPass() && (requestDTO.getSelectedSerials() != null && 
                !requestDTO.getSelectedSerials().isEmpty())) {
            TestInspectValidationDTO resultNC = checkFailureNc(requestDTO.getPartNumber(), requestDTO.getOperationCode(), requestDTO.getBusinessUnit(), requestDTO.getMasterBusinessUnit(), requestDTO.getSelectedSerials(), requestDTO.getComponents(), defectCodeList);
            // if any of the NC checks failed, don't perform any further validations as we cannot continue
            if(!resultNC.getIsSuccessful()) {
                isSuccessful = false;
            } else {
                response.setCreateNc(resultNC.isCreateNc());
            }
            if(message.length() > 0) {
                message.append("\n");
            }
            message.append(resultNC.getMessage());
        }
        if(isSuccessful) {
            response.setValidated(true);
            if(message.length() > 0) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                response.setMessage(message.toString());
            }
        } else {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(message.toString());
        }

        return response;
    }

    public TestInspectValidationDTO checkFailureNc(String partNumber, String operationCode, String businessUnit, String masterBusinessUnit, List<String> serialNums, List<TestInspectComponentsDTO> components, List<DefectCodeDTO> defectCodeList) {
        if(isNull(serialNums)) {
            throw new IllegalArgumentException(objToString(serialNums, List.class));
        }
        if(isNull(components)) {
            throw new IllegalArgumentException(objToString(components, List.class));
        }
        if(isNull(defectCodeList)) {
            throw new IllegalArgumentException(objToString(defectCodeList, List.class));
        }

        List<String> businessUnits = businessUnitService.getBusinessUnitList(businessUnit);
        GItemMaster gItemMaster = itemDAO.getItemMaster(partNumber, businessUnits);
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(businessUnit);
        TestInspectValidationDTO resultDTO;
        TestInspectValidationDTO responseDTO = new TestInspectValidationDTO();
        List<String> refDesignators = new ArrayList<>();

        // construct distinct list of not null/blank components.
        for(TestInspectComponentsDTO component : components) {
            if(!refDesignators.contains(component.getRefDesignator())) {
                refDesignators.add(component.getRefDesignator());
            }
        }

        if("T".equals(gBusinessUnit.getActivateClassKLevelQa())) {
            resultDTO = forceClassKQaNC(partNumber, operationCode, businessUnit, gItemMaster.getClassKDefectLimit(), serialNums, refDesignators);
            if(!resultDTO.getIsSuccessful()) {
                responseDTO.setIsSuccessful(false);
            }
            if(!responseDTO.isCreateNc()) {
                responseDTO.setCreateNc(resultDTO.isCreateNc());
            }
            responseDTO.setMessage(responseDTO.getMessage() + resultDTO.getMessage());
        }

        if(responseDTO.getIsSuccessful() && "T".equals(gBusinessUnit.getActivateExcessiveDelidding())) {
            resultDTO = forceExcessiveDeliddingNC(partNumber, operationCode, businessUnit, masterBusinessUnit, gItemMaster.getExcessiveDeliddingLimit(), serialNums, components, defectCodeList);
            if(!resultDTO.getIsSuccessful()) {
                responseDTO.setIsSuccessful(false);
            }
            if(!responseDTO.isCreateNc()) {
                responseDTO.setCreateNc(resultDTO.isCreateNc());
            }
            responseDTO.setMessage(responseDTO.getMessage() + resultDTO.getMessage());
        }

        if(responseDTO.getIsSuccessful() && "T".equals(gBusinessUnit.getActivateExcessiveRework())) {
            resultDTO = forceExcessiveReworkNC(partNumber, operationCode, businessUnit, masterBusinessUnit, gItemMaster.getExcessiveDeliddingLimit(), serialNums, components, defectCodeList);
            if(!resultDTO.getIsSuccessful()) {
                responseDTO.setIsSuccessful(false);
            }
            if(!responseDTO.isCreateNc()) {
                responseDTO.setCreateNc(resultDTO.isCreateNc());
            }
            responseDTO.setMessage(responseDTO.getMessage() + resultDTO.getMessage());
        }

        return responseDTO;
    }

    public TestInspectValidationDTO forceClassKQaNC(String partNumber, String operationCode, String businessUnit, Long thresholdLimit, List<String> serialNums, List<String> refDesignators) {
        if(isNull(serialNums)) {
            throw new IllegalArgumentException(objToString(serialNums, List.class));
        }
        if(isNull(refDesignators)) {
            throw new IllegalArgumentException(objToString(refDesignators, List.class));
        }

        TestInspectValidationDTO responseDTO = new TestInspectValidationDTO();

        int counter = 0;
        Long defectCnt;

        StringBuilder strBuilder = new StringBuilder(100);

        strBuilder.append("The Test / Inspection Operation cannot be completed for Operation Code ").append(operationCode).append("\n");
        strBuilder.append("and Part Number ").append(partNumber).append(" using multiple Serial Numbers and/or multiple Defect Lines. \n");
        strBuilder.append("The Maximum Class 'K' Quality Assurance defect count has been reached for one or more \n");
        strBuilder.append("Part Number, Serial Number, Reference Designator combinations, and due to multiple Serial Numbers \n");
        strBuilder.append("meeting the need for Class 'K' Quality Assurance Nonconformances, you must perform a separate Test / Inspection \n");
        strBuilder.append("for each of the following Serial Number/Reference Designator combinations that have reached the threshold: \n");

        for(String aRefDesignator : refDesignators) {
            for(String aSerialNum : serialNums) {
                defectCnt = 1L + testInspectValidationDAO.getKClassDefectCount(partNumber, aSerialNum, aRefDesignator, businessUnit);
                if(defectCnt >= thresholdLimit) {
                    counter++;
                    strBuilder.append("Serial Number: ").append(aSerialNum).append(" / Reference Designator: ").append(aRefDesignator).append(" \n");
                }
            }
        }

        if(counter == 0) {
            responseDTO.setIsSuccessful(true);
        } else {
            responseDTO.setMessage(strBuilder.toString());
            if(counter != serialNums.size()) {
                responseDTO.setIsSuccessful(false);
            } else {
                responseDTO.setIsSuccessful(true);
                responseDTO.setCreateNc(true);
            }
        }

        return responseDTO;
    }

    public TestInspectValidationDTO forceExcessiveDeliddingNC(String partNumber, String operationCode, String businessUnit, String masterBusinessUnit, Long thresholdLimit, List<String> serialNums, List<TestInspectComponentsDTO> components, List<DefectCodeDTO> defectCodeList) {
        if(isNull(serialNums)) {
            throw new IllegalArgumentException(objToString(serialNums, List.class));
        }
        if(isNull(components)) {
            throw new IllegalArgumentException(objToString(components, List.class));
        }
        if(isNull(defectCodeList)) {
            throw new IllegalArgumentException(objToString(defectCodeList, List.class));
        }

        TestInspectValidationDTO responseDTO = new TestInspectValidationDTO();

        int counter = 0;
        long defectCnt;
        List<String> refDesignators = new ArrayList<>();

        StringBuilder strBuilder = new StringBuilder(100);
        strBuilder.append("The Test / Inspection Operation cannot be completed for Operation Code ").append(operationCode).append("\n");
        strBuilder.append("and Part Number ").append(partNumber).append(" using multiple Serial Numbers and/or multiple Defect Lines. \n");
        strBuilder.append("The Maximum Excessive Delidding defect count has been reached for one or more \n");
        strBuilder.append("Part Number, Serial Number, Reference Designator combinations, and due to multiple Serial Numbers \n");
        strBuilder.append("meeting the need for Excessive Delidding Nonconformances, you must perform a separate Test / Inspection\n");
        strBuilder.append("for each of the following Serial Number/Reference Designator combinations that have reached the threshold: \n");

        // We only want to process this once per unique refDesignator
        for(TestInspectComponentsDTO component : components) {
            if(!refDesignators.contains(component.getRefDesignator())) {
                refDesignators.add(component.getRefDesignator());

                for(String aSerialNum : serialNums) {
                    defectCnt = countDefectIfExecssiveDelidding(component.getDefectCode(), defectCodeList);
                    defectCnt = defectCnt + testInspectValidationDAO.getDeliddingDefectCount(partNumber, aSerialNum, component.getRefDesignator(), businessUnit, masterBusinessUnit);
                    if(defectCnt >= thresholdLimit) {
                        counter++;
                        strBuilder.append("Serial Number: ").append(aSerialNum).append(" / Reference Designator: ").append(component.getRefDesignator()).append(" \n");
                    }
                }
            }
        }

        if(counter == 0) {
            responseDTO.setIsSuccessful(true);
        } else {
            responseDTO.setMessage(strBuilder.toString());
            if(counter != serialNums.size()) {
                responseDTO.setIsSuccessful(false);
            } else {
                responseDTO.setIsSuccessful(true);
                responseDTO.setCreateNc(true);
            }
        }

        return responseDTO;
    }

    public TestInspectValidationDTO forceExcessiveReworkNC(String partNumber, String operationCode, String businessUnit, String masterBusinessUnit, Long thresholdLimit, List<String> serialNums, List<TestInspectComponentsDTO> components, List<DefectCodeDTO> defectCodeList) {
        if(isNull(serialNums)) {
            throw new IllegalArgumentException(objToString(serialNums, List.class));
        }
        if(isNull(components)) {
            throw new IllegalArgumentException(objToString(components, List.class));
        }
        if(isNull(defectCodeList)) {
            throw new IllegalArgumentException(objToString(defectCodeList, List.class));
        }

        TestInspectValidationDTO responseDTO = new TestInspectValidationDTO();

        int counter = 0;
        long defectCnt;
        List<String> refDesignators = new ArrayList<>();

        StringBuilder strBuilder = new StringBuilder(100);
        strBuilder.append("The Test / Inspection Operation cannot be completed for Operation Code ").append(operationCode).append("\n");
        strBuilder.append("and Part Number ").append(partNumber).append(" using multiple Serial Numbers and/or multiple Defect Lines. \n");
        strBuilder.append("The Maximum Excessive Rework defect count has been reached for one or more \n");
        strBuilder.append("Part Number, Serial Number, Reference Designator combinations, and due to multiple Serial Numbers \n");
        strBuilder.append("meeting the need for Excessive Rework Nonconformances, you must perform a separate Test / Inspection \n");
        strBuilder.append("for each of the following Serial Number/Reference Designator combinations that have reached the threshold: \n");

        // We only want to process this once per unique refDesignator
        for(TestInspectComponentsDTO component : components) {
            if(!refDesignators.contains(component.getRefDesignator())) {
                refDesignators.add(component.getRefDesignator());

                for(String aSerialNum : serialNums) {
                    defectCnt = countDefectIfExecssiveRework(component.getDefectCode(), defectCodeList);
                    defectCnt = defectCnt + testInspectValidationDAO.getReworkDefectCount(partNumber, aSerialNum, component.getRefDesignator(), businessUnit, masterBusinessUnit);
                    if(defectCnt >= thresholdLimit) {
                        counter++;
                        strBuilder.append("Serial Number: ").append(aSerialNum).append(" / Reference Designator: ").append(component.getRefDesignator()).append(" \n");
                    }
                }
            }
        }

        if(counter == 0) {
            responseDTO.setIsSuccessful(true);
        } else {
            responseDTO.setMessage(strBuilder.toString());
            if(counter != serialNums.size()) {
                responseDTO.setIsSuccessful(false);
            } else {
                responseDTO.setIsSuccessful(true);
                responseDTO.setCreateNc(true);
            }
        }

        return responseDTO;
    }

    public DefectCodeDTO getDefectCodeFromList(List<DefectCodeDTO> defectCodes, String value) {
        if(isNull(defectCodes)) {
            throw new IllegalArgumentException(objToString(defectCodes, List.class));
        }

        for(DefectCodeDTO defectCodeDTO : defectCodes) {
            if(value.equals(defectCodeDTO.getDefectCode())) {
                return defectCodeDTO;
            }
        }
        return null;
    }

    public List<DefectCodeDTO> getDefectCodeList(String businessUnit, String masterBusinessUnit, List<TestInspectComponentsDTO> components) {
        if(isNull(components)) {
            throw new IllegalArgumentException(objToString(components, List.class));
        }

        List<DefectCodeDTO> resultList = new ArrayList();
        DefectCodeDTO defectCodeDTO;
        List<String> businessUnits = businessUnitService.getBusinessUnitList(businessUnit);

        for(TestInspectComponentsDTO component : components) {
            defectCodeDTO = getDefectCodeFromList(resultList, component.getDefectCode());
            if(defectCodeDTO == null) {
                GDefectCodes getDefectCode = defectCodesDAO.getDefectCode("SN", component.getDefectCode(), businessUnits);
                if(getDefectCode != null) {
                    resultList.add(new DefectCodeDTO(getDefectCode));
                }
            }
        }
        return resultList;
    }

    public int countDefectIfExecssiveDelidding(String defectCode, List<DefectCodeDTO> defectCodeList) {
        if(isNull(defectCodeList)) {
            throw new IllegalArgumentException(objToString(defectCodeList, List.class));
        }

        int result = 0;

        DefectCodeDTO defectCodeDTO = getDefectCodeFromList(defectCodeList, defectCode);
        if((defectCodeDTO != null) && "T".equals(defectCodeDTO.getUseForExcessiveDelidding())) {
            result = 1;
        }
        return result;
    }

    public int countDefectIfExecssiveRework(String defectCode, List<DefectCodeDTO> defectCodeList) {
        if(isNull(defectCodeList)) {
            throw new IllegalArgumentException(objToString(defectCodeList, List.class));
        }

        int result = 0;

        DefectCodeDTO defectCodeDTO = getDefectCodeFromList(defectCodeList, defectCode);
        if((defectCodeDTO != null) && "T".equals(defectCodeDTO.getUseForExcessiveRework())) {
            result = 1;
        }
        return result;
    }

    public TestInspectValidationDTO validComponentDetails(SnSetupDTO snSetup, String businessUnit, String masterBusinessUnit, List<TestInspectComponentsDTO> components, List<DefectCodeDTO> defectCodeList, boolean isFailure, boolean isSkipPartNumber, boolean isSkipSupplier) {
        if(isNull(components)) {
            throw new IllegalArgumentException(objToString(components, List.class));
        }
        if(isNull(defectCodeList)) {
            throw new IllegalArgumentException(objToString(defectCodeList, List.class));
        }

        TestInspectValidationDTO responseDTO = new TestInspectValidationDTO();
        DefectCodeDTO defectCode;

        Set<String> failedFields = new LinkedHashSet<>();
        for(TestInspectComponentsDTO component : components) {
            if(isFailure && (("0".equals(component.getDefectCode())) || (isNullorEmpty(component.getDefectCode())))) {
                responseDTO.setIsSuccessful(false);
                responseDTO.setMessage("Defect Code 0 (Zero) cannot be used with a Fail");
                return responseDTO;
            }

            defectCode = getDefectCodeFromList(defectCodeList, component.getDefectCode());

            if(forceComponentDataEntry(defectCode)) {
                if(isNullorEmpty(component.getPartNumber()) || isNullorEmpty(component.getRefDesignator())) {
                    responseDTO.setIsSuccessful(false);
                    responseDTO.setMessage("If you have used a Component Type Defect Code and its "
                            + "Force Entry of Component Parts Parameter is true, then you must enter both a "
                            + "Component Part Number and a Component Reference Designator.");
                    return responseDTO;
                }

                ValidationType validation = ValidationType.fromString(snSetup.getComponentValidate());
                ResultAndMessage resultPair = validationService.validatePart(component.getPartNumber(), businessUnit, validation);
                if(!isSkipPartNumber && !resultPair.isSuccessful) {
                    failedFields.add("PART_NUMBER");
                    responseDTO.setValidationTypeOfFailure(validation.getText());
                    responseDTO.setMessage(resultPair.message);
                    responseDTO.setIsSuccessful(false);
                }

                validation = ValidationType.fromString(snSetup.getSupplierValidate());
                resultPair = validationService.validateSupplier(component.getSupplier(), businessUnit, validation);
                if(!isSkipSupplier && !resultPair.isSuccessful) {
                    failedFields.add("SUPPLIER_OR_SITE_CODE");
                    responseDTO.setValidationTypeOfFailure(validation.getText());
                    responseDTO.setMessage(resultPair.message);
                    responseDTO.setIsSuccessful(false);
                }
                List<String> failedFieldsList = new ArrayList<>(failedFields);
                responseDTO.setFailedFields(failedFieldsList);
            } else {
                ValidationType validation = ValidationType.fromString(snSetup.getComponentValidate());
                ResultAndMessage resultPair = validationService.validatePart(component.getPartNumber(), businessUnit, validation);
                if(!isSkipPartNumber && !resultPair.isSuccessful) {
                    failedFields.add("PART_NUMBER");
                    responseDTO.setValidationTypeOfFailure(validation.getText());
                    responseDTO.setMessage(resultPair.message);
                    responseDTO.setIsSuccessful(false);
                }
                validation = ValidationType.fromString(snSetup.getSupplierValidate());
                resultPair = validationService.validateSupplier(component.getSupplier(), businessUnit, validation);
                if(!isSkipSupplier && !resultPair.isSuccessful) {
                    failedFields.add("SUPPLIER_SITE_COMBINATION");
                    responseDTO.setValidationTypeOfFailure(validation.getText());
                    responseDTO.setMessage(resultPair.message);
                    responseDTO.setIsSuccessful(false);
                }
                List<String> failedFieldsList = new ArrayList<>(failedFields);
                responseDTO.setFailedFields(failedFieldsList);
            }
        }
        return responseDTO;
    }

    public Boolean forceComponentDataEntry(DefectCodeDTO defectCode) {
        Boolean result;
        if(defectCode == null) {
            result = false;
        } else {
            result = (("T".equals(defectCode.getComponentDefect())) && ("T".equals(defectCode.getForceCompDetails())));
        }
        return result;
    }

    public Long getOpCodeRevision(TestInspectValidationRequestDTO requestDTO) {
        Long iOpCodeRevision = (long)1;
        if((requestDTO.getWorkOrder() != null) && (requestDTO.getOperationCode() != null) && (requestDTO.getStepOrder() != null && !"0".equals(Long.toString(requestDTO.getStepOrder()))) && (requestDTO.getStepOrderSub() != null && !"0".equals(Long.toString(requestDTO.getStepOrderSub())))) {
            GWorkOrderOperationSteps woOpStepOpcodeRevision = workOrderDAO.getGWorkOrderOperationStep(requestDTO.getWorkOrder(), requestDTO.getOperationCode(), requestDTO.getStepOrder().toString(), requestDTO.getStepOrderSub().toString(), requestDTO.getBusinessUnit(), requestDTO.getMasterBusinessUnit());

            if(woOpStepOpcodeRevision != null) {
                iOpCodeRevision = woOpStepOpcodeRevision.getRouteRev();
            }
        }
        return iOpCodeRevision;
    }
}
