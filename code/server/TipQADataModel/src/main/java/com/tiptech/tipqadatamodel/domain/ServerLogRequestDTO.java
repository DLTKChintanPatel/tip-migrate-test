// LINT_TAG 80B164B724A413CB77C51BA56B8E62A9D00D00E58C6AFFB5230B9CC3712995BA
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class ServerLogRequestDTO extends BaseRequestDTO {

    private String module;
    private List<ModuleLogLevelDTO> moduleLogLevelList;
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

    public List<ModuleLogLevelDTO> getModuleLogLevelList() {
        return moduleLogLevelList;
    }

    public void setModuleLogLevelList(List<ModuleLogLevelDTO> moduleLogLevelList) {
        this.moduleLogLevelList = moduleLogLevelList;
    }

    public Integer getLogDuration() {
        return logDuration;
    }

    public void setLogDuration(Integer logDuration) {
        this.logDuration = logDuration;
    }
}
