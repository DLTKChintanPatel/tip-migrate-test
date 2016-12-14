//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.dto.SnProcRequestDTO;
import com.tiptech.tipqadatamodel.dto.SnProcResponseDTO;
import com.tiptech.tipqadatamodel.dto.SnTransSnDTO;
import com.tiptech.tipqadatamodel.dto.TestInspectComponentsDTO;
import com.tiptech.tipqaservices.dto.TestInspectSaveRequestDTO;
import com.tiptech.tipqaservices.dto.TestInspectSaveResponseDTO;
import com.tiptech.tipqaservices.dto.TestInspectValidationResponseDTO;
import com.tiptech.tipqaservices.util.DebugUtility;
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
    
    public TestInspectSaveResponseDTO saveTestInspect(TestInspectSaveRequestDTO requestDTO) throws Exception{

        TestInspectSaveResponseDTO responseDTO = new TestInspectSaveResponseDTO();
        Boolean doOutbound = true;

        if(isNull(requestDTO)){
            throw new IllegalArgumentException(DebugUtility.objToString(requestDTO, TestInspectSaveRequestDTO.class));
        }

        TestInspectValidationResponseDTO responseValidate = testInspectValidateService.validateTestInspect(requestDTO);
        if (responseValidate.getValidated() == false) {
            responseDTO.setMessage(responseValidate.getMessage());
            responseDTO.setMessageType(responseValidate.getMessageType());
            return responseDTO;
        }

        SnProcRequestDTO snProcDTO = getSnProcRequest(requestDTO);
        SnProcResponseDTO procResponse;

        if (requestDTO.isIsPass() == true) {
            procResponse = snProcService.executeSnProc(snProcDTO, doOutbound);
            if (procResponse.isIsSuccess()) {
                saveProcDetails(requestDTO, procResponse);
            } else {
                responseDTO.setMessage(procResponse.getMessage());
                responseDTO.setMessageType(procResponse.getMessageType());
                return responseDTO;
            }
        } else {
            for (TestInspectComponentsDTO component : requestDTO.getComponents()) {
                snProcDTO.setDefectCode(component.getDefectCode());
                snProcDTO.setDefectQty(component.getDefectQty());
                snProcDTO.setComponentPart(component.getPartNumber());

                procResponse = snProcService.executeSnProc(snProcDTO, doOutbound);
                if (procResponse.isIsSuccess()) {
                    saveProcDetails(requestDTO, procResponse);
                } else {
                    responseDTO.setMessage(procResponse.getMessage());
                    responseDTO.setMessageType(procResponse.getMessageType());
                    return responseDTO;
                }
                doOutbound = false;
            }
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
        snProcDTO.setOpCodeRevision(testInspectValidateService.getOpCodeRevision(requestDTO));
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
        snProcDTO.setPartRevision(requestDTO.getInspectionPartRev());
        snProcDTO.setOperator(requestDTO.getLoginId());
        if (requestDTO.getSelectedSerials() == null) {
            snProcDTO.setDateCodeQuantity(Long.valueOf(1));
        } else {
            snProcDTO.setDateCodeQuantity(Long.valueOf(requestDTO.getSelectedSerials().size()));
        }

        if (!isNull(requestDTO.getSelectedSerials())) {
            requestDTO.getSelectedSerials().stream().forEach((serialNum) -> {
                snProcDTO.getSerialnum().add(serialNum);
            });
        }

        if (!isNull(requestDTO.getComponents()) && (requestDTO.getComponents().isEmpty())){
            snProcDTO.setAccepted(true);
        } else {
            snProcDTO.setAccepted(false);
        }
        return snProcDTO;

          // Not used fields
          //  snProcDTO.setLotCode;
          //  snProcDTO.setHeatCode;
          //  snProcDTO.setDateCode;
          //  snProcDTO.setTraceCode;
          //  snProcDTO.setNcLetter;
          //  snProcDTO.setNcQtyNc;
          //  snProcDTO.setFromHost;
          //  snProcDTO.setComponentPart;
          //  snProcDTO.setReinspect; ?? where is this from/used in legacy?

      }
    
    private void saveProcDetails(TestInspectSaveRequestDTO requestDTO, SnProcResponseDTO procResponse) throws Exception{
        if (isNull(requestDTO)){
            throw new IllegalArgumentException(DebugUtility.objToString(requestDTO, TestInspectSaveRequestDTO.class));
        }
        
        for (SnTransSnDTO snTransSnDTO : procResponse.getSnTransSnDTOList() ) {
            if (!isNull(requestDTO.getToolNum()) && (requestDTO.getToolNum().size() > 0)) {
                for (String toolNum : requestDTO.getToolNum()) {
                    toolUsageService.updateToolUsageSN(snTransSnDTO.getSnTransHistSn(), requestDTO.getBusinessUnit(), toolNum);
                }
            }
            
            if (!isNull(requestDTO.getOperationCustomPopupDTO())) {
                testInspectService.saveOperationCustomPopup(snTransSnDTO.getSnTransHistSn(), requestDTO.getBusinessUnit(), requestDTO.getOperationCustomPopupDTO());
            } else if (requestDTO.getSnDefectPopupDTO() != null) {
                testInspectService.saveSnDefectPopup(snTransSnDTO.getSnTransHistSn(), requestDTO.getBusinessUnit(), requestDTO.getSnDefectPopupDTO());
            }
             
            if (!isNull(requestDTO.getSpecialInstructions())) {
         
                testInspectService.saveSnTransSpecInstRel(snTransSnDTO.getSnTransHistSn(), snTransSnDTO.getRevision(), requestDTO.getBusinessUnit(), requestDTO.getSpecialInstructions());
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
}
