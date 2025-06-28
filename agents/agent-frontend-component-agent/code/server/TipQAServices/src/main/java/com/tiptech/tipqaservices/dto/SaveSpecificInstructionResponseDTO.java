// LINT_TAG 1293C8A9098E893DC26A99A23881CF7102ACA8007256B753A4C64272E3AFB80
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
    private String planApprovalStatus;

    public String getPlanApprovalStatus() {
        return planApprovalStatus;
    }

    public void setPlanApprovalStatus(String planApprovalStatus) {
        this.planApprovalStatus = planApprovalStatus;
    }

    public SnSpecInstructions getSnSpecificInstruction() {
        return snSpecificInstruction;
    }

    public void setSnSpecificInstruction(SnSpecInstructions snSpecificInstruction) {
        this.snSpecificInstruction = snSpecificInstruction;
    }
}
