// LINT_TAG 343BD48365843A1377BE14DB89406240C5905D10835D744FA1E48BB4EB51FFC5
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
}
