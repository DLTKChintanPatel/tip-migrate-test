// LINT_TAG 7F58865F644761E3DECA8CB3E09A8DDC6225DA0586774BD62305322ABDAA6CF9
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
