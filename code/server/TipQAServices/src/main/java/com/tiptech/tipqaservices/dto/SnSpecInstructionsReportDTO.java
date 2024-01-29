// LINT_TAG 53F36490B21EC802793E5ADF6DB80473E85C6B3F69867B1EA2A3174264D2D235
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.dto.MemoTextForReportDTO;
import com.tiptech.tipqadatamodel.dto.SpecificInstructionEditorDTO;

import java.util.List;

public class SnSpecInstructionsReportDTO extends SnSpecInstructions {
    private String specInstText;
    private List<MemoTextForReportDTO> instructionCommentsDTO;
    private String isWas;
    private boolean deleted;
    private List<SpecificInstructionEditorDTO> specInstructionEditorDTO;
    private String operationDesc;
    private List<String> attachNames;

    public String getSpecInstText() {
        return specInstText;
    }

    public void setSpecInstText(String specInstText) {
        this.specInstText = specInstText;
    }

    public List<MemoTextForReportDTO> getInstructionCommentsDTO() {
        return instructionCommentsDTO;
    }

    public void setInstructionCommentsDTO(List<MemoTextForReportDTO> instructionCommentsDTO) {
        this.instructionCommentsDTO = instructionCommentsDTO;
    }

    public String getIsWas() {
        return isWas;
    }

    public void setIsWas(String isWas) {
        this.isWas = isWas;
    }

    public boolean isDeleted() {
        return deleted;
    }

    public void setDeleted(boolean deleted) {
        this.deleted = deleted;
    }

    public List<SpecificInstructionEditorDTO> getSpecInstructionEditorDTO() {
        return specInstructionEditorDTO;
    }

    public void setSpecInstructionEditorDTO(List<SpecificInstructionEditorDTO> specInstructionEditorDTO) {
        this.specInstructionEditorDTO = specInstructionEditorDTO;
    }

    public String getOperationDesc() {
        return operationDesc;
    }

    public void setOperationDesc(String operationDesc) {
        this.operationDesc = operationDesc;
    }

    public List<String> getAttachNames() {
        return attachNames;
    }

    public void setAttachNames(List<String> attachNames) {
        this.attachNames = attachNames;
    }
}
