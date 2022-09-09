// LINT_TAG D30E90363947911552B98F785C2AA0B170D852454D2C29D83791246A953620C3
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class AgentAdministrationDTO {
    private Long agentOptionsPk;
    private String enableAgent;
    private String agentType;
    private Long agentStatusPk;

    public AgentAdministrationDTO() {

    }

    public AgentAdministrationDTO(Object[] queryResult) {
        int indx = 0;
        this.agentOptionsPk = ((BigDecimal)queryResult[indx++]).longValue();
        this.enableAgent = (String) queryResult[indx++];
        this.agentType = (String) queryResult[indx++];
        this.agentStatusPk = ((BigDecimal)queryResult[indx++]).longValue();
    }

    public Long getAgentOptionsPk() {
        return agentOptionsPk;
    }

    public void setAgentOptionsPk(Long agentOptionsPk) {
        this.agentOptionsPk = agentOptionsPk;
    }

    public String getEnableAgent() {
        return enableAgent;
    }

    public void setEnableAgent(String enableAgent) {
        this.enableAgent = enableAgent;
    }

    public String getAgentType() {
        return agentType;
    }

    public void setAgentType(String agentType) {
        this.agentType = agentType;
    }

    public Long getAgentStatusPk() {
        return agentStatusPk;
    }

    public void setAgentStatusPk(Long agentStatusPk) {
        this.agentStatusPk = agentStatusPk;
    }
}
