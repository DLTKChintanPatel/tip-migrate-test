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
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getInstructions() == null) {
            String message = "IP Instructions List request expects a value for the following : \nReceived the values :\nInstructions List : " + getInstructions();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
