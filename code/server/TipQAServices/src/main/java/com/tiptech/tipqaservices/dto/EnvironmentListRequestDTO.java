// LINT_TAG CDC64124729B1BFD1267CC618A77C812F9565D2065E76B366BB176241C0356F2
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
