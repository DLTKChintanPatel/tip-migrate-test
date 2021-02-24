// LINT_TAG E4AA4CB4999450E3EC4DFD54F0E6B5B363ADEDC4C410BCC27EDF2686D6258E98
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.StgBomUpper;

import java.util.Date;
import java.util.List;
import java.util.Map;

public class ProcessSubAgentDTO extends ProcessAgentDTO {
    Map<String, String> orgIdCodeMap;
    Date currentDate;

    public ProcessSubAgentDTO() {
    }

    public ProcessSubAgentDTO(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs, Map<String, String> orgIdCodeMap, Date currentDate, StgBomUpper lastStgBomUpperProcessed) {
        super(agentInfo, logId, logs);
        this.orgIdCodeMap = orgIdCodeMap;
        this.currentDate = currentDate;
        this.lastStgBomUpperProcessed = lastStgBomUpperProcessed;
    }

    //usedByWoBom
    private StgBomUpper lastStgBomUpperProcessed;

    public Map<String, String> getOrgIdCodeMap() {
        return orgIdCodeMap;
    }

    public void setOrgIdCodeMap(Map<String, String> orgIdCodeMap) {
        this.orgIdCodeMap = orgIdCodeMap;
    }

    public StgBomUpper getLastStgBomUpperProcessed() {
        return lastStgBomUpperProcessed;
    }

    public void setLastStgBomUpperProcessed(StgBomUpper lastStgBomUpperProcessed) {
        this.lastStgBomUpperProcessed = lastStgBomUpperProcessed;
    }

    public Date getCurrentDate() {
        return currentDate;
    }

    public void setCurrentDate(Date currentDate) {
        this.currentDate = currentDate;
    }
}
