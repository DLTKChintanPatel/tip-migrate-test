/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class SaveSpecificInstructionResponseDTO extends BaseDTO {
    private SnSpecInstructions snSpecificInstruction;

    public SnSpecInstructions getSnSpecificInstruction() {
        return snSpecificInstruction;
    }

    public void setSnSpecificInstruction(SnSpecInstructions snSpecificInstruction) {
        this.snSpecificInstruction = snSpecificInstruction;
    }
}
