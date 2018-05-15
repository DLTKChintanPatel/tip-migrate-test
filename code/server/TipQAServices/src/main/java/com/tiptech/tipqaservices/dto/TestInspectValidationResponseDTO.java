//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class TestInspectValidationResponseDTO extends BaseDTO {
    
    private boolean validated;
    private boolean askToContinue;
    private boolean createNc;
    private List<String> failedSerialNumList;

    public boolean getValidated() {
        return validated;
    }

    public void setValidated(boolean validated) {
        this.validated = validated;
    }

    public boolean isAskToContinue() {
        return askToContinue;
    }

    public void setAskToContinue(boolean askToContinue) {
        this.askToContinue = askToContinue;
    }

    public boolean isCreateNc() {
        return createNc;
    }

    public void setCreateNc(boolean createNc) {
        this.createNc = createNc;
    }

    public List<String> getFailedSerialNumList() {
        return failedSerialNumList;
    }

    public void setFailedSerialNumList(List<String> failedSerialNumList) {
        this.failedSerialNumList = failedSerialNumList;
    }


    
}
