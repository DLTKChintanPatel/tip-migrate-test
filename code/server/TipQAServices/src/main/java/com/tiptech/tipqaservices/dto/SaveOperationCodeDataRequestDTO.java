// LINT_TAG 449C298059D236D0D962CA60976B6429C1B81B03E175CD8448456AFF36CE2C8F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.OpCritRequiredTools;
import com.tiptech.tipqadatamodel.dto.OperationDefectRelationDTO;
import com.tiptech.tipqadatamodel.dto.OperationSkillRelationDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class SaveOperationCodeDataRequestDTO {
    private boolean isOperationCodeDetailUpdated;
    private boolean isOpCodeToSkillLevelRelUpdated;
    private boolean isOpCodeToDefectCodeRelUpdated;
    private GOperation operationRecord;
    private List<OperationSkillRelationDTO> opeartionCodeToSkillLevelList;
    private List<OperationDefectRelationDTO> operationCodeToDefectCodeList;
    private List<OpCritRequiredTools> requiredToolsList;

    public GOperation getOperationRecord() {
        return operationRecord;
    }

    public void setOperationRecord(GOperation operationRecord) {
        this.operationRecord = operationRecord;
    }     

    public boolean isIsOperationCodeDetailUpdated() {
        return isOperationCodeDetailUpdated;
    }

    public void setIsOperationCodeDetailUpdated(boolean isOperationCodeDetailUpdated) {
        this.isOperationCodeDetailUpdated = isOperationCodeDetailUpdated;
    }

    public boolean isIsOpCodeToSkillLevelRelUpdated() {
        return isOpCodeToSkillLevelRelUpdated;
    }

    public void setIsOpCodeToSkillLevelRelUpdated(boolean isOpCodeToSkillLevelRelUpdated) {
        this.isOpCodeToSkillLevelRelUpdated = isOpCodeToSkillLevelRelUpdated;
    }


    public boolean isIsOpCodeToDefectCodeRelUpdated() {
        return isOpCodeToDefectCodeRelUpdated;
    }

    public void setIsOpCodeToDefectCodeRelUpdated(boolean isOpCodeToDefectCodeRelUpdated) {
        this.isOpCodeToDefectCodeRelUpdated = isOpCodeToDefectCodeRelUpdated;
    }

    public List<OperationSkillRelationDTO> getOpeartionCodeToSkillLevelList() {
        return opeartionCodeToSkillLevelList;
    }

    public void setOpeartionCodeToSkillLevelList(List<OperationSkillRelationDTO> opeartionCodeToSkillLevelList) {
        this.opeartionCodeToSkillLevelList = opeartionCodeToSkillLevelList;
    }

    public List<OperationDefectRelationDTO> getOperationCodeToDefectCodeList() {
        return operationCodeToDefectCodeList;
    }

    public void setOperationCodeToDefectCodeList(List<OperationDefectRelationDTO> operationCodeToDefectCodeList) {
        this.operationCodeToDefectCodeList = operationCodeToDefectCodeList;
    }

    public List<OpCritRequiredTools> getRequiredToolsList() {
        return requiredToolsList;
    }

    public void setRequiredToolsList(List<OpCritRequiredTools> requiredToolsList) {
        this.requiredToolsList = requiredToolsList;
    }
    
}
