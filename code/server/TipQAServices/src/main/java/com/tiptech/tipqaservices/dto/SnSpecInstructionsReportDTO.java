// LINT_TAG 81E555F41CA0C99D922304B769717E3EC4AF0DCDBD8C791779246F2269AFDC91
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.dto.MemoTextForReportDTO;

import java.util.List;

public class SnSpecInstructionsReportDTO extends SnSpecInstructions {
    private String specInstText;
    private List<MemoTextForReportDTO> instructionCommentsDTO;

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
}
