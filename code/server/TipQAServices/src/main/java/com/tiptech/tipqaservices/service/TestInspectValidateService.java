//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.DefectCodesDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.ItemMasterHoldDAO;
import com.tiptech.tipqadatamodel.dao.SerialReworkOrScrapDAO;
import com.tiptech.tipqadatamodel.dao.SnSetupDAO;
import com.tiptech.tipqadatamodel.dao.TestInspectValidationDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GItemMasterHold;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.dto.TestInspectComponentsDTO;
import com.tiptech.tipqaservices.dto.TestInspectValidationRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.DefectCodeDTO;
import com.tiptech.tipqaservices.dto.TestInspectValidationDTO;
import com.tiptech.tipqaservices.dto.TestInspectValidationResponseDTO;
import com.tiptech.tipqaservices.util.DebugUtility;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class TestInspectValidateService{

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

    public TestInspectValidationResponseDTO validateTestInspect(TestInspectValidationRequestDTO requestDTO) throws SQLException{
        TestInspectValidationResponseDTO response = new TestInspectValidationResponseDTO();
        response.setValidated(false);
        response.setAskToContinue(false);
        response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        StringBuilder message = new StringBuilder(2048);
        boolean isSuccessful = true;

        SnSetup snSetup;

        snSetup = snSetupDAO.getSnSetup(requestDTO.getBusinessUnit());

        long iOpCodeRevision = 1;
// psuedo code here...
        if((requestDTO.getWorkOrder() != null) && (requestDTO.getOperationCode() != null) && (requestDTO.getStepOrder() != null && !"0".equals(requestDTO.getStepOrder())) && (requestDTO.getStepOrderSub() != null && !"0".equals(requestDTO.getStepOrderSub()))){
            Long woOpStepOpcodeRevision = workOrderDAO.getGWorkOrderOperationStep(requestDTO.getWorkOrder(), requestDTO.getOperationCode(), requestDTO.getStepOrder(), requestDTO.getStepOrderSub(), requestDTO.getBusinessUnit(), requestDTO.getMasterBusinessUnit());

            if(woOpStepOpcodeRevision != null){
                iOpCodeRevision = woOpStepOpcodeRevision;
            }
        }

        // ToDo: Add Exclusion: not implementing this yet
        // If OperationCode > '' and BU.InterfaceType = 'DELTEK' and ActivateOutboundIpInspect then ...
        //  Check.. GET_OPERATION_CONTROL(_FROM_HIST)
        if(requestDTO.getRetestInsp() && "T".equals(snSetup.getWarnIfRetestInsp())){
            // Add warning that this is a retest - mcRetestWarning - yes/no continue?
            message.append("This Serial Number / Part Number combination has already been completed for this Operation / Step Order / Sub Step Order");
        }

        GItemMasterHold gItemMasterHold = itemMasterHoldDAO.getItemMasterOnHold(requestDTO.getPartNumber(), requestDTO.getBusinessUnit(), requestDTO.getMasterBusinessUnit());
        if(gItemMasterHold != null){
            isSuccessful = false;
            message.append("Cannot perform a Test / Inspection using a Part Number that is on Hold");
        }

// Now for each requestDTO.serialNum we need to see if it's scrapped
        if(isSuccessful){
            for(String aSerialNum : requestDTO.getSelectedSerials()){
                Boolean isScrap = serialReworkOrScrapDAO.getSerialIsScrapped(snSetup.getDfltScrapOpCode(), requestDTO.getBusinessUnit(), requestDTO.getPartNumber(), aSerialNum, snSetup.getSnUniqueOrSnPn());
                if(isScrap){
                    isSuccessful = false;
                    message.append("Cannot perform a Test / Inspection for this Serial Number / Part Number combination ( " + requestDTO.getPartNumber() + " / " + aSerialNum + " ) as it has been scrapped.");
                }
            }
        }

        // Perform some checks only if it's a failure/defect
        if(isSuccessful && !requestDTO.isIsPass()){
            TestInspectComponentsDTO testInspectComponentsDTO = requestDTO.getComponents().get(0);

            if(isNull(testInspectComponentsDTO)){
                throw new IllegalArgumentException(objToString(testInspectComponentsDTO, TestInspectComponentsDTO.class));
            }
            
            if("0".equals(testInspectComponentsDTO.getDefectCode())){
                isSuccessful = false;
                message.append("Defect Code 0 (Zero) cannot be used with a Fail.");
            }

            if(isSuccessful){
                TestInspectValidationDTO resultNC = checkFailureNc(requestDTO.getPartNumber(), requestDTO.getOperationCode(), requestDTO.getBusinessUnit(), requestDTO.getMasterBusinessUnit(), requestDTO.getSelectedSerials(), requestDTO.getComponents());
                // if any of the NC checks failed, don't perform any further validations as we cannot continue
                if(!resultNC.isIsSuccessful()){
                    isSuccessful = false;
                }
                else{
                    response.setCreateNc(resultNC.isCreateNc());
                }
                message.append(resultNC.getMessage());
            }
        }

        if(isSuccessful){
            response.setValidated(true);
            if(message.length() > 0){
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                response.setMessage(message.toString());
                response.setAskToContinue(true);
            }
        }
        else{
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(message.toString());
        }
        return response;
    }

    public TestInspectValidationDTO checkFailureNc(String partNumber, String operationCode, String businessUnit, String masterBusinessUnit, List<String> serialNums, List<TestInspectComponentsDTO> components, List<DefectCodeDTO> defectCodeList){
        GItemMaster gItemMaster = itemDAO.getItemMaster(partNumber, businessUnit, masterBusinessUnit);
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(businessUnit);
        TestInspectValidationDTO resultDTO;
        TestInspectValidationDTO responseDTO = new TestInspectValidationDTO();
        List<String> refDesignators = new ArrayList<>();

        // construct distinct list of not null/blank components.
        for(TestInspectComponentsDTO component : components){
            if(!refDesignators.contains(component.getRefDesignator())){
                refDesignators.add(component.getRefDesignator());
            }
        }

        if("T".equals(gBusinessUnit.getActivateClassKLevelQa())){
            resultDTO = forceClassKQaNC(partNumber, operationCode, businessUnit, gItemMaster.getClassKDefectLimit(), serialNums, refDesignators);
            if(!resultDTO.isIsSuccessful()){
                responseDTO.setIsSuccessful(false);
                responseDTO.setMessage(resultDTO.getMessage());
            }
            responseDTO.setCreateNc(resultDTO.isCreateNc());
        }

        if(responseDTO.isIsSuccessful() && "T".equals(gBusinessUnit.getActivateExcessiveDelidding())){
            //resultDTO = forceExcessiveDeliddingNC(partNumber, operationCode, businessUnit, masterBusinessUnit, gItemMaster.getExcessiveDeliddingLimit(), serialNums, components);
            resultDTO = forceExcessiveDeliddingNC(partNumber, operationCode, businessUnit, masterBusinessUnit, gItemMaster.getExcessiveDeliddingLimit(), serialNums, components, defectCodeList);
            if(!resultDTO.isIsSuccessful()){
                responseDTO.setIsSuccessful(false);
                responseDTO.setMessage(resultDTO.getMessage());
            }
            responseDTO.setCreateNc(resultDTO.isCreateNc());
        }

        if(responseDTO.isIsSuccessful() && "T".equals(gBusinessUnit.getActivateExcessiveRework())){
            resultDTO = forceExcessiveReworkNC(partNumber, operationCode, businessUnit, masterBusinessUnit, gItemMaster.getExcessiveDeliddingLimit(), serialNums, components);
            if(!resultDTO.isIsSuccessful()){
                responseDTO.setIsSuccessful(false);
                responseDTO.setMessage(resultDTO.getMessage());
            }
            responseDTO.setCreateNc(resultDTO.isCreateNc());
        }

        return responseDTO;
    }

    public TestInspectValidationDTO forceClassKQaNC(String partNumber, String operationCode, String businessUnit, Long thresholdLimit, List<String> serialNums, List<String> refDesignators){
        TestInspectValidationDTO responseDTO = new TestInspectValidationDTO();

        int counter = 0;
        Long defectCnt;

        StringBuilder strBuilder = new StringBuilder(100);

        strBuilder.append("The Test / Inspection Operation cannot be completed for Operation Code " + operationCode + "\n");
        strBuilder.append("and Part Number " + partNumber + " using multiple Serial Numbers and/or multiple Defect Lines. \n");
        strBuilder.append("The Maximum Class 'K' Quality Assurance defect count has been reached for one or more \n");
        strBuilder.append("Part Number, Serial Number, Reference Designator combinations, and due to multiple Serial Numbers \n");
        strBuilder.append("meeting the need for Class 'K' Quality Assurance Nonconformances, you must perform a separate Test / Inspection \n");
        strBuilder.append("for each of the following Serial Number/Reference Designator combinations that have reached the threshold: \n");

        for(String aRefDesignator : refDesignators){
            for(String aSerialNum : serialNums){
                defectCnt = testInspectValidationDAO.getKClassDefectCount(partNumber, aSerialNum, aRefDesignator, businessUnit);
                if(defectCnt >= thresholdLimit){
                    counter++;
                    strBuilder.append("Serial Number: " + aSerialNum + " / Reference Designator: " + aRefDesignator + " \n");
                }
            }
        }

        if(counter == 0){
            responseDTO.setIsSuccessful(true);
        }
        else{
            if(counter != serialNums.size()){
                responseDTO.setIsSuccessful(false);
                responseDTO.setMessage(strBuilder.toString());
                responseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
            else{
                responseDTO.setIsSuccessful(true);
                responseDTO.setCreateNc(true);
            }
        }

        return responseDTO;
    }

    public TestInspectValidationDTO forceExcessiveDeliddingNC(String partNumber, String operationCode, String businessUnit, String masterBusinessUnit, Long thresholdLimit, List<String> serialNums, List<TestInspectComponentsDTO> components){
        TestInspectValidationDTO responseDTO = new TestInspectValidationDTO();

        int counter = 0;
        long defectCnt;
        List<String> refDesignators = new ArrayList<>();

        StringBuilder strBuilder = new StringBuilder(100);
        strBuilder.append("The Test / Inspection Operation cannot be completed for Operation Code " + operationCode + "\n");
        strBuilder.append("and Part Number " + partNumber + " using multiple Serial Numbers and/or multiple Defect Lines. \n");
        strBuilder.append("The Maximum Excessive Delidding defect count has been reached for one or more \n");
        strBuilder.append("Part Number, Serial Number, Reference Designator combinations, and due to multiple Serial Numbers \n");
        strBuilder.append("meeting the need for Excessive Delidding Nonconformances, you must perform a separate Test / Inspection \n");
        strBuilder.append("for each of the following Serial Number/Reference Designator combinations that have reached the threshold: \n");

        // We only want to process this once per unique refDesignator
        for(TestInspectComponentsDTO component : components){
            if(!refDesignators.contains(component.getRefDesignator())){
                refDesignators.add(component.getRefDesignator());

                if(testInspectValidationDAO.countDefectIfExecssiveDelidding(component.getDefectCode(), businessUnit, masterBusinessUnit)){
                    defectCnt = 1;
                }
                else{
                    defectCnt = 0;
                }

                for(String aSerialNum : serialNums){
                    defectCnt = defectCnt + testInspectValidationDAO.getDeliddingDefectCount(partNumber, aSerialNum, component.getRefDesignator(), businessUnit, masterBusinessUnit);
                    if(defectCnt >= thresholdLimit){
                        counter++;
                        strBuilder.append("Serial Number: " + aSerialNum + " / Reference Designator: " + component.getRefDesignator() + " \n");
                    }
                }
            }
        }

        if(counter == 0){
            responseDTO.setIsSuccessful(true);
        }
        else{
            if(counter != serialNums.size()){
                responseDTO.setIsSuccessful(false);
                responseDTO.setMessage(strBuilder.toString());
                responseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
            else{
                responseDTO.setIsSuccessful(true);
                responseDTO.setCreateNc(true);
            }
        }

        return responseDTO;
    }

    public TestInspectValidationDTO forceExcessiveReworkNC(String partNumber, String operationCode, String businessUnit, String masterBusinessUnit, Long thresholdLimit, List<String> serialNums, List<TestInspectComponentsDTO> components){
        TestInspectValidationDTO responseDTO = new TestInspectValidationDTO();

        int counter = 0;
        long defectCnt;
        List<String> refDesignators = new ArrayList<>();

        StringBuilder strBuilder = new StringBuilder(100);
        strBuilder.append("The Test / Inspection Operation cannot be completed for Operation Code " + operationCode + "\n");
        strBuilder.append("and Part Number " + partNumber + " using multiple Serial Numbers and/or multiple Defect Lines. \n");
        strBuilder.append("The Maximum Excessive Rework defect count has been reached for one or more \n");
        strBuilder.append("Part Number, Serial Number, Reference Designator combinations, and due to multiple Serial Numbers \n");
        strBuilder.append("meeting the need for Excessive Rework Nonconformances, you must perform a separate Test / Inspection \n");
        strBuilder.append("for each of the following Serial Number/Reference Designator combinations that have reached the threshold: \n");

        // We only want to process this once per unique refDesignator
        for(TestInspectComponentsDTO component : components){
            if(!refDesignators.contains(component.getRefDesignator())){
                refDesignators.add(component.getRefDesignator());

                if(testInspectValidationDAO.countDefectIfExecssiveRework(component.getDefectCode(), businessUnit, masterBusinessUnit)){
                    defectCnt = 1;
                }
                else{
                    defectCnt = 0;
                }

                for(String aSerialNum : serialNums){
                    defectCnt = defectCnt + testInspectValidationDAO.getReworkDefectCount(partNumber, aSerialNum, component.getRefDesignator(), businessUnit, masterBusinessUnit);
                    if(defectCnt >= thresholdLimit){
                        counter++;
                        strBuilder.append("Serial Number: " + aSerialNum + " / Reference Designator: " + component.getRefDesignator() + " \n");
                    }
                }
            }
        }

        if(counter == 0){
            responseDTO.setIsSuccessful(true);
        }
        else{
            if(counter != serialNums.size()){
                responseDTO.setIsSuccessful(false);
                responseDTO.setMessage(strBuilder.toString());
                responseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
            else{
                responseDTO.setIsSuccessful(true);
                responseDTO.setCreateNc(true);
            }
        }

        return responseDTO;
    }
    
    public DefectCodeDTO getDefectCodeFromList(List<DefectCodeDTO> defectCodes, String value)  {
        if (isNull(defectCodes)){
            throw new IllegalArgumentException(DebugUtility.objToString(defectCodes, List.class));
        }
        
        for (DefectCodeDTO defectCodeDTO : defectCodes) {
            if (value.equals(defectCodeDTO.getDefectCode())) {
                return defectCodeDTO;
            }
        }
        return null;
    }
    
    public List<DefectCodeDTO> getDefectCodeList (String businessUnit, String masterBusinessUnit, List<TestInspectComponentsDTO> components) {
        List<DefectCodeDTO> resultList = new ArrayList();
        DefectCodeDTO defectCodeDTO;
  
        for (TestInspectComponentsDTO component : components) {
            defectCodeDTO = getDefectCodeFromList(resultList, component.getDefectCode());
            if (defectCodeDTO == null) {
                GDefectCodes getDefectCode = defectCodesDAO.getDefectCode("SN", component.getDefectCode(), businessUnit, masterBusinessUnit);

                if (getDefectCode != null) {
                    defectCodeDTO = new DefectCodeDTO();
                    //.. assign gDefectCode values to defectCodeDTO .. via assign method in DTO?
                    //resultList.append(defectCodeDTO);  
                }
            }
        }
        return resultList;
    }
    
}
