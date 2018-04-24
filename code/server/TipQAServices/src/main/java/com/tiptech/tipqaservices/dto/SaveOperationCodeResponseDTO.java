/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.OperationDefectRelationDTO;
import com.tiptech.tipqadatamodel.dto.OperationSkillRelationDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class SaveOperationCodeResponseDTO extends BaseDTO{
    private GOperation operationRecord;
    private List<OperationSkillRelationDTO> opSkillRelationList;
    private List<OperationDefectRelationDTO> opDefectRelationList;

    public GOperation getOperationRecord() {
        return operationRecord;
    }

    public void setOperationRecord(GOperation operationRecord) {
        this.operationRecord = operationRecord;
    }

    public List<OperationSkillRelationDTO> getOpSkillRelationList() {
        return opSkillRelationList;
    }

    public void setOpSkillRelationList(List<OperationSkillRelationDTO> opSkillRelationList) {
        this.opSkillRelationList = opSkillRelationList;
    }

    public List<OperationDefectRelationDTO> getOpDefectRelationList() {
        return opDefectRelationList;
    }

    public void setOpDefectRelationList(List<OperationDefectRelationDTO> opDefectRelationList) {
        this.opDefectRelationList = opDefectRelationList;
    }

    
}
