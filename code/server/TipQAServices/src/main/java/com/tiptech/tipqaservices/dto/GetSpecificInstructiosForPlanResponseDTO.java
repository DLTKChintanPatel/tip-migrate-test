// LINT_TAG 2F27997FDD37EF2B690446881C62C4DDCDFA833B922C367EE6B1768E8DA0EDF1
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class GetSpecificInstructiosForPlanResponseDTO extends BaseDTO{
    private List<SnSpecInstructions> specificInstructionList;

    public void setSpecificInstructionList(List<SnSpecInstructions> specificInstructionList) {
        this.specificInstructionList = specificInstructionList;
    }

    public List<SnSpecInstructions> getSpecificInstructionList() {
        return specificInstructionList;
    }
}
