// LINT_TAG A6C149284D45E36DF6F05228C66A11E9A1C3A3D96050A2FFC0B18B110BE3D895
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
