// LINT_TAG 237429BBA857767EE57C6D55DAA0CBB2F7C77D15A600D55FFF765428351FEEE9
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class SpecificInstructionReportAndDataDTO {

    private List<SnSpecInstructionsDTO> travelerReportInstructionList;
    private  List<SFEInstructionDTO> instructionData;

    public List<SnSpecInstructionsDTO> getTravelerReportInstructionList() {
        return travelerReportInstructionList;
    }

    public void setTravelerReportInstructionList(List<SnSpecInstructionsDTO> travelerReportInstructionList) {
        this.travelerReportInstructionList = travelerReportInstructionList;
    }

    public List<SFEInstructionDTO> getInstructionData() {
        return instructionData;
    }

    public void setInstructionData(List<SFEInstructionDTO> instructionData) {
        this.instructionData = instructionData;
    }
}
