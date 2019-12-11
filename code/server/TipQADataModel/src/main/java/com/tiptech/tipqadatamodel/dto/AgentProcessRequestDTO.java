// LINT_TAG 323E49532DF2AFED0417C0FD81D109CB67C47CB192BA4BC3D5967C626EE630E6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author mob
 */
public class AgentProcessRequestDTO extends BaseDTO {
    private String businessUnit;
    private String mrpType;
    private String agentType;
    private String interfaceType;

    public AgentProcessRequestDTO() {
    }

    public AgentProcessRequestDTO(String businessUnit, String mrpType, String agentType, String interfaceType) {
        this.businessUnit = businessUnit;
        this.mrpType = mrpType;
        this.agentType = agentType;
        this.interfaceType = interfaceType;
    }

    public AgentProcessRequestDTO(String businessUnit, String mrpType, String agentType) {
        this.businessUnit = businessUnit;
        this.mrpType = mrpType;
        this.agentType = agentType;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getMrpType() {
        return mrpType;
    }

    public void setMrpType(String mrpType) {
        this.mrpType = mrpType;
    }

    public String getAgentType() {
        return agentType;
    }

    public void setAgentType(String agentType) {
        this.agentType = agentType;
    }

    public String getInterfaceType() {
        return interfaceType;
    }

    public void setInterfaceType(String interfaceType) {
        this.interfaceType = interfaceType;
    }

    @Override
    public String toString() {
        return "AgentProcessRequestDTO{" + "businessUnit=" + businessUnit + ", mrpType=" + mrpType + ", agentType=" + agentType + '}';
    }

    public String getKey() {
        return getBusinessUnit() + getMrpType() + getAgentType();
    }

}
