//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class TestInspectValidationDTO extends BaseDTO{

    private boolean isSuccessful;
    private boolean createNc;
    
    public TestInspectValidationDTO() {
        this.isSuccessful = true;
        this.setMessage("");
        this.createNc = false;
        
    }

    public boolean getIsSuccessful() {
        return isSuccessful;
    }

    public void setIsSuccessful(boolean isSuccessful) {
        this.isSuccessful = isSuccessful;
    }

    public boolean isCreateNc() {
        return createNc;
    }

    public void setCreateNc(boolean createNc) {
        this.createNc = createNc;
    }
}
