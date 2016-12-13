//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SnProcRequestDTO;
import com.tiptech.tipqadatamodel.dto.TestInspectComponentsDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes.MESSAGE_TYPE;
import com.tiptech.tipqaservices.dto.TestInspectSaveRequestDTO;
import com.tiptech.tipqaservices.dto.TestInspectSaveResponseDTO;
import com.tiptech.tipqaservices.dto.TestInspectValidationResponseDTO;
import com.tiptech.tipqaservices.util.DebugUtility;
import java.sql.SQLException;
import static java.util.Objects.isNull;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class TestInspectSaveService {

    @Autowired
    TestInspectValidateService testInspectValidateService;
    
    @Autowired
    SnProcService snProcService;
    
    @Autowired
    NonconformanceDAO nonconformanceDAO;
    
    public TestInspectSaveResponseDTO saveTestInspect(TestInspectSaveRequestDTO requestDTO) throws SQLException{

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
        
        BaseDTO response;

        if (requestDTO.getIsPass() == true) {
            response = snProcService.executeSnProc(snProcDTO, doOutbound);
            responseDTO.setMessage(response.getMessage());
            responseDTO.setMessageType(response.getMessageType());
            return responseDTO;

        } else {
            for (TestInspectComponentsDTO component : requestDTO.getComponents()) {
                snProcDTO.setDefectCode(component.getDefectCode());
                snProcDTO.setDefectQty(component.getDefectQty());
                snProcDTO.setComponentPart(component.getPartNumber());

                response = snProcService.executeSnProc(snProcDTO, doOutbound);
                if (response.getMessageType() == MESSAGE_TYPE.ERROR) {
                    responseDTO.setMessage(response.getMessage());
                    responseDTO.setMessageType(response.getMessageType());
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
            snProcDTO.setDateCodeQuantity(new Long(1));
        } else {
            snProcDTO.setDateCodeQuantity(new Long(requestDTO.getSelectedSerials().size()));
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
}
