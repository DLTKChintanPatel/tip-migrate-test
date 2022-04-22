// LINT_TAG E99A500511A0F52789E23703307C9D58364D1CA47F7F52BD2B1D42CF195D8D9C
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class ServerLogRequestDTO extends BaseRequestDTO {

    private String module;
    private List<String> moduleList;
    private String loggingLevel;
    private String requestType;
    private Integer logDuration;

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

    public Integer getLogDuration() {
        return logDuration;
    }

    public void setLogDuration(Integer logDuration) {
        this.logDuration = logDuration;
    }
}
