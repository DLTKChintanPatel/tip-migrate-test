// LINT_TAG D9BDA8F1C94B04E4C3C9DC8761C51642E4E4D6FA08BCB300B1F3171AFADBC7A4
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

    public List<AgentLogDTO> getAgentLogList() {
        return agentLogList;
    }

    public void setAgentLogList(List<AgentLogDTO> agentLogList) {
        this.agentLogList = agentLogList;
    }
}
