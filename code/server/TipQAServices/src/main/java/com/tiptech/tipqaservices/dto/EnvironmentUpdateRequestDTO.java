// LINT_TAG 193CFF43686E139E9893C5F463F6BBC16E7D505A3178796935DAAC40C71C87E0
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
