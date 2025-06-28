// LINT_TAG 3E2F799FBFF36B51D8601FFB263D8F43F6ACEA0F8EEB870D614FFA3F5C710BFB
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
