// LINT_TAG EC3C91B94ECC100483940B03C9D225865B9007779D8D9453A1E68B38BA1058B3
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
        return getBusinessUnit() + getMrpType() + getInterfaceType() + getAgentType();
    }

}
