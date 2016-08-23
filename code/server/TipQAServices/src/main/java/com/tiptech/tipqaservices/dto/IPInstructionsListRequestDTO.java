package com.tiptech.tipqaservices.dto;

import java.util.List;

public class IPInstructionsListRequestDTO {   
    private List<InspectionMemoRequestDTO> instructions;

    public List<InspectionMemoRequestDTO> getInstructions() {
        return instructions;
    }

    public void setInstructions(List<InspectionMemoRequestDTO> instructions) {
        this.instructions = instructions;
    }
    
}
