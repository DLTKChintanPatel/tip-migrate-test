// LINT_TAG 8A6704E5B40A8DAF51206C7BB13D4B3CFCD8DCC384419670757D14B8DF0C571B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChEnvironment;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class EnvironmentUpdateRequestDTO extends BaseRequestDTO{
    private ChEnvironment environment;
    private boolean isNew;

    public void setEnvironment(ChEnvironment environment) {
        this.environment = environment;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public ChEnvironment getEnvironment() {
        return environment;
    }

    public boolean isIsNew() {
        return isNew;
    }
}
