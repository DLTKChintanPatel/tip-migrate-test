// LINT_TAG 7F4A38E5DADCDE792DA39A67D5130375DFF59D0C098E8ECD025F0989DAB733BD
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class ServerLogRequestDTO extends BaseRequestDTO {

    private String module;
    private List<ModuleLogLevelDTO> moduleLogLevelList;
    private String logLevel;
    private String requestType;
    private Integer logDuration;

    public String getModule() {
        return module;
    }

    public void setModule(String module) {
        this.module = module;
    }

    public String getLogLevel() {
        return logLevel;
    }

    public void setLogLevel(String logLevel) {
        this.logLevel = logLevel;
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
