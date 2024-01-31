// LINT_TAG 543F5DFDDF402426E7A2C6FC45180CA7C221DFF6CCD309584C6C2B016B0E5906
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class UpdateAgentStatusViewResponseDTO extends BaseDTO{
    private AgentInfoDTO agentInfo;
    private GBusinessUnit currentBusinsessUnit;

    public AgentInfoDTO getAgentInfo() {
        return agentInfo;
    }

    public void setAgentInfo(AgentInfoDTO agentInfo) {
        this.agentInfo = agentInfo;
    }

    public GBusinessUnit getCurrentBusinsessUnit() {
        return currentBusinsessUnit;
    }

    public void setCurrentBusinsessUnit(GBusinessUnit currentBusinsessUnit) {
        this.currentBusinsessUnit = currentBusinsessUnit;
    }
}
