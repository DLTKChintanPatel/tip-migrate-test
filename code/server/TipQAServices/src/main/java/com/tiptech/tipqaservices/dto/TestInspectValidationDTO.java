// LINT_TAG AD85AA894C45E664162A87040E1FC263481E4BBFFA57FB574FCF7C591E60BE5F
//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class TestInspectValidationDTO extends BaseDTO{

    private boolean isSuccessful;
    private boolean createNc;
    private List<String> failedFields;
    private String validationTypeOfFailure;
    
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

    public List<String> getFailedFields() {
        return failedFields;
    }

    public void setFailedFields(List<String> failedFields) {
        this.failedFields = failedFields;
    }

    public String getValidationTypeOfFailure() {
        return validationTypeOfFailure;
    }

    public void setValidationTypeOfFailure(String validationTypeOfFailure) {
        this.validationTypeOfFailure = validationTypeOfFailure;
    }
}
