// LINT_TAG DBDC1E4A94149BEC35AFB3FCEA44D6827E0CDABF666A7681B58922FFAE2376DA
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
