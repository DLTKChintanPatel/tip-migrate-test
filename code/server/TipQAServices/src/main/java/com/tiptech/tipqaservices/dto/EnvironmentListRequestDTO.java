// LINT_TAG CE0C2B4C07978D64463593048A008F4567E9D59F1BECBADEA32CF06A828E1EFB
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class EnvironmentListRequestDTO extends BaseRequestDTO{
    private String environment;
    private String environmentDesc;

    public void setEnvironment(String environment) {
        this.environment = environment;
    }

    public void setEnvironmentDesc(String environmentDesc) {
        this.environmentDesc = environmentDesc;
    }

    public String getEnvironment() {
        return environment;
    }

    public String getEnvironmentDesc() {
        return environmentDesc;
    }
}
