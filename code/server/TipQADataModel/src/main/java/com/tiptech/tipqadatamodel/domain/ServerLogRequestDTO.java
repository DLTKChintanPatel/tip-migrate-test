// LINT_TAG B3C78C7FE0A677178B34C2E9D91536EEB1EF4EF08BA62901F5BC8C8101E2375C
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class ServerLogRequestDTO extends BaseRequestDTO {

    private String module;
    private List<String> moduleList;
    private String loggingLevel;
    private String requestType;

    public String getModule() {
        return module;
    }

    public void setModule(String module) {
        this.module = module;
    }

    public String getLoggingLevel() {
        return loggingLevel;
    }

    public void setLoggingLevel(String loggingLevel) {
        this.loggingLevel = loggingLevel;
    }

    public String getRequestType() {
        return requestType;
    }

    public void setRequestType(String requestType) {
        this.requestType = requestType;
    }

    public List<String> getModuleList() {
        return moduleList;
    }

    public void setModuleList(List<String> moduleList) {
        this.moduleList = moduleList;
    }
}
