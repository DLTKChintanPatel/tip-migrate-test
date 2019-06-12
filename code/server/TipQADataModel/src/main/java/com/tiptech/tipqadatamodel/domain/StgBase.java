// LINT_TAG C3BECDC18785403180FDD880D9CBF6E4CB8643DAF8F10DD0DF4AD1536E27E7D8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.io.IOException;
import java.sql.SQLException;

/**
 *
 * @author mob
 */
public class StgBase extends DomainBase {
 
    private EnumTypes.AGENT_STAT agentStat;

    public StgBase() {
        setAgentStat(EnumTypes.AGENT_STAT.SUCCESS);
    }

    
    public EnumTypes.AGENT_STAT getAgentStat() {
        return agentStat;
    }

    public void setAgentStat(EnumTypes.AGENT_STAT agentStat) {
        this.agentStat = agentStat;
    }
    
    public String validate(String propName, String value, int length, boolean required, long logId, AgentInfoDTO agentInfo, AgentLog agentLog) throws SQLException, IOException {
        String response = value;
        
        try {
            if (StringHelper.isNullorEmpty(value) && required) {
                setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, 
                            "NULL value not allowed for property: " + propName);
            }
            else if (value.length() > length) {
                setAgentStat(EnumTypes.AGENT_STAT.WARNING);
                response = value.substring(0, length-1);
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING, 
                            String.format("Trimming value for property '%s' from '%s' to '%s'", propName, value, response));
            }
        }
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, 
                    "StgBase.validate Exception: " + e.getMessage());
        }

        return response;
    }

}
