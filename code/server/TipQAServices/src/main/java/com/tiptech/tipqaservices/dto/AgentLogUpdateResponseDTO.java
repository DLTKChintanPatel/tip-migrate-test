// LINT_TAG B8ECF3DDCC025DEB0A8E540F5AEDD227635AFFDBA625454A4A3EED6501881858
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogListResponseDTO;
import java.util.List;

public class AgentLogUpdateResponseDTO extends AgentLogListResponseDTO {
    private List<AgentInfoDTO> agentInfoList;

    public List<AgentInfoDTO> getAgentInfoList() {
        return agentInfoList;
    }

    public void setAgentInfoList(List<AgentInfoDTO> agentInfoList) {
        this.agentInfoList = agentInfoList;
    }
}
