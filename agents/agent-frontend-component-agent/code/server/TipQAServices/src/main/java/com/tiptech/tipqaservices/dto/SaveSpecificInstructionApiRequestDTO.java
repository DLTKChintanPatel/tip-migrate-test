// LINT_TAG AC885AF0310446FFE140AD6E0CC729AF4712C14007B9CE8BD3DFF7559C6F65
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;


public class SaveSpecificInstructionApiRequestDTO extends BaseRequestDTO {
    private String transType;
    private List<SpecificInstructionApiRequestDTO> snSpecificInstructions;

    public String getTransType() {
        return transType;
    }

    public void setTransType(String transType) {
        this.transType = transType;
    }

    public List<SpecificInstructionApiRequestDTO> getSnSpecificInstructions() {
        return snSpecificInstructions;
    }

    public void setSnSpecificInstructions(List<SpecificInstructionApiRequestDTO> snSpecificInstructions) {
        this.snSpecificInstructions = snSpecificInstructions;
    }

    @Override
    public boolean validate() throws Exception {
        super.validate();
        if (this.getTransType() == null) {
            String message = "Request expects a value for the following : \nReceived the values :\ntransType : " + getTransType();
            throw new IllegalArgumentException(message);
        }
        if (!"AI".contains(this.getTransType())) {
            String message = "transType needs to be A or I. Found: " + getTransType();
            throw new IllegalArgumentException(message);
        }
        return true;
    }
}
