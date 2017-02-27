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
    
    @Override
    public String toString(){
        StringBuilder strBu = new StringBuilder(100)
                .append("Class : ")
                .append(getClass().getCanonicalName())
                .append("/n instructions Size : ")
                .append(this.instructions.size());
                  
            return strBu.toString(); 
    }
}
