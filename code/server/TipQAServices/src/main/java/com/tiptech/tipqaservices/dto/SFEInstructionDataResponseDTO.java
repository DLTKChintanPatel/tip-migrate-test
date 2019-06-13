// LINT_TAG A9667C1C9CF8455FC85D46B1EF8FA2CBC2C54119DEC45518A48616035632F329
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
    private List<Long> nonViewableAttachments;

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

    public List<Long> getNonViewableAttachments() {
        return nonViewableAttachments;
    }

    public void setNonViewableAttachments(List<Long> nonViewableAttachments) {
        this.nonViewableAttachments = nonViewableAttachments;
    }

    
}
