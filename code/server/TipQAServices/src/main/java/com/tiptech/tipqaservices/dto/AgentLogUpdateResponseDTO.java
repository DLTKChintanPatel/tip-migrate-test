// LINT_TAG F8D3BF6846C10102A71D89F096F05EB5046E8755104156ED7BD2DBA5356C825C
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
