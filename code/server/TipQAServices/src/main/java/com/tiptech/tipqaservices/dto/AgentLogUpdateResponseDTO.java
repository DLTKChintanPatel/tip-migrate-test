// LINT_TAG 72C7225E38CC651FA258D63A844B29BFEED314B04BD5FF02DFBA3EBE66406975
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
