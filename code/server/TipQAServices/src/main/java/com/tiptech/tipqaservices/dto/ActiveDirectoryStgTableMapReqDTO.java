// LINT_TAG 43AFBB63F40FFB12158C177180353AEF09833BE6ECA2F791548F4BE304AF93F9
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ActiveDirectoryStgTableMapReqDTO extends BaseRequestDTO {
    String agentName;

    public String getAgentName() {
        return agentName;
    }

    public void setAgentName(String agentName) {
        this.agentName = agentName;
    }
}
