// LINT_TAG 95DD1641F2F2F2C02CDC197543FFAFC9737DB2E9A89C8453A46507CF6C51840E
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

    public AgentProcessRequestDTO() {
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

    @Override
    public String toString() {
        return "AgentProcessRequestDTO{" + "businessUnit=" + businessUnit + ", mrpType=" + mrpType + ", agentType=" + agentType + '}';
    }

}
