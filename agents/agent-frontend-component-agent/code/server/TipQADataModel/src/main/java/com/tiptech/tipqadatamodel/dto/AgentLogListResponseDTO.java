// LINT_TAG C8DBA8C3FDBD354C4CC188A725D0453B4470F7BB73A8B64C8C6F949E07A66E78
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author mob
 */
public class AgentLogListResponseDTO extends BaseDTO {
     
    private List<AgentLogDTO> agentLogList;
    private Long totalCount;

    public List<AgentLogDTO> getAgentLogList() {
        return agentLogList;
    }

    public void setAgentLogList(List<AgentLogDTO> agentLogList) {
        this.agentLogList = agentLogList;
    }

    public Long getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(Long totalCount) {
        this.totalCount = totalCount;
    }
}
