// LINT_TAG BA7B4E79DB098ED6446CCE8EA4A8D7356FD85FEA3B3888E18289A9E2F38F8B70
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ActiveDirectoryAndDatabaseFieldMap;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class ActiveDirectoryStgTableMapReqDTO extends BaseRequestDTO {
    String agentName;
    private List<ActiveDirectoryAndDatabaseFieldMap> activeDirectoryAndDatabaseFieldMapList;

    public String getAgentName() {
        return agentName;
    }

    public void setAgentName(String agentName) {
        this.agentName = agentName;
    }

    public List<ActiveDirectoryAndDatabaseFieldMap> getActiveDirectoryAndDatabaseFieldMapList() {
        return activeDirectoryAndDatabaseFieldMapList;
    }

    public void setActiveDirectoryAndDatabaseFieldMapList(List<ActiveDirectoryAndDatabaseFieldMap> activeDirectoryAndDatabaseFieldMapList) {
        this.activeDirectoryAndDatabaseFieldMapList = activeDirectoryAndDatabaseFieldMapList;
    }
}
