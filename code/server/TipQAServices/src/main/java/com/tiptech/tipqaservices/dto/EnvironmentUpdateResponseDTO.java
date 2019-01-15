// LINT_TAG 1CA69636BE6084859456135A471B2A696F856503585467A743EE117262A333EF
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChEnvironment;
import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class EnvironmentUpdateResponseDTO extends BaseDTO{
    private ChEnvironment environment;

    public void setEnvironment(ChEnvironment environment) {
        this.environment = environment;
    }

    public ChEnvironment getEnvironment() {
        return environment;
    }
}
