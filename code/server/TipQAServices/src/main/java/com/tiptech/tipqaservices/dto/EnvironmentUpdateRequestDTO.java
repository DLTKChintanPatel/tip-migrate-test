// LINT_TAG 8AFB1B3BAE39A4ECACE6AE31B2FB70EA5AA08D2DED79E6D2C0452AC8222C6C2F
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
