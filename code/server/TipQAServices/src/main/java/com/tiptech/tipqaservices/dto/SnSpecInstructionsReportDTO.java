// LINT_TAG 8BD945AAFC5FFE59FA1394E96DD8417EF6BE4206218AE8EDFB374776D71C8FF7
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.dto.MemoTextForReportDTO;

import java.util.List;

public class SnSpecInstructionsReportDTO extends SnSpecInstructions {
    private String specInstText;
    private List<MemoTextForReportDTO> instructionCommentsDTO;
    private String isWas;
    private boolean deleted;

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
}
