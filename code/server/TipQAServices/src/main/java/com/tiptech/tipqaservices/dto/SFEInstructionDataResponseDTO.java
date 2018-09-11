// LINT_TAG 1315E1E454DED4087FA6EA58C32122D1495294009A97B1C4475C88CEE886C9B7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SFEInstructionConcatenatedDTO;
import com.tiptech.tipqadatamodel.dto.SFEInstructionDTO;
import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author rs
 */
public class SFEInstructionDataResponseDTO extends BaseDTO{
    
    private List<SFEInstructionDTO> instructionData = new ArrayList<>();
    private SFEInstructionConcatenatedDTO instructionConcatenated;

    public SFEInstructionConcatenatedDTO getInstructionConcatenated() {
        return instructionConcatenated;
    }

    public void setInstructionConcatenated(SFEInstructionConcatenatedDTO instructionConcatenated) {
        this.instructionConcatenated = instructionConcatenated;
    }

    public List<SFEInstructionDTO> getInstructionData() {
        return instructionData;
    }

    public void setInstructionData(SFEInstructionDTO instructionData) {
        this.instructionData.add(instructionData);
    }

    
}
