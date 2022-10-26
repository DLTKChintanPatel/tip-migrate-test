// LINT_TAG 6000C128975BE795A06E93F81EFAEF66A3F27F136CDE49A8C98759B64D7A8B3A
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class AgentAdministrationDTO {
    private Long agentOptionsPk;
    private String enableAgent;
    private String agentType;
    private Long agentStatusPk;
    private String interfaceType;

    public AgentAdministrationDTO() {

    }

    public AgentAdministrationDTO(Object[] queryResult) {
        int indx = 0;
        this.agentOptionsPk = ((BigDecimal)queryResult[indx++]).longValue();
        this.enableAgent = (String) queryResult[indx++];
        this.agentType = (String) queryResult[indx++];
        this.agentStatusPk = ((BigDecimal)queryResult[indx++]).longValue();
        this.interfaceType = (String) queryResult[indx++];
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

    public String getInterfaceType() {
        return interfaceType;
    }

    public void setInterfaceType(String interfaceType) {
        this.interfaceType = interfaceType;
    }
}
