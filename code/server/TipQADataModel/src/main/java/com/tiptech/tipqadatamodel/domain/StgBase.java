// LINT_TAG E6E97967D426D7EA90B43025DC3FAA31928B11F4A937F46BA7F7FE2671B420D8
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
import java.math.BigDecimal;
import java.sql.Clob;
import java.sql.SQLException;

/**
 *
 * @author mob
 */
public class StgBase extends DomainBase {
 
    private EnumTypes.AGENT_STAT agentStat;

    private String businessUnit;
    private String rStatus;
    private String transType;
    private Boolean errorCode;
    private Clob errorMsg;
    
    public StgBase() {
        setAgentStat(EnumTypes.AGENT_STAT.SUCCESS);
    }

    public String validate(String propName, String value, int length, boolean required, long logId, AgentInfoDTO agentInfo, AgentLog agentLog) throws SQLException, IOException {
        String response = value;
        
        try {
            if (StringHelper.isNullorEmpty(value) && required) {
                setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, 
                            "NULL value not allowed for property: " + propName);
            }
            else if (!StringHelper.isNullorEmpty(value) && value.length() > length) {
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

    public EnumTypes.AGENT_STAT getAgentStat() {
        return agentStat;
    }

    public void setAgentStat(EnumTypes.AGENT_STAT agentStat) {
        this.agentStat = agentStat;
    }
    
    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getTransType() {
        return transType;
    }

    public void setTransType(String transType) {
        this.transType = transType;
    }

    public Boolean getErrorCode() {
        return errorCode;
    }

    public void setErrorCode(Boolean errorCode) {
        this.errorCode = errorCode;
    }

    public Clob getErrorMsg() {
        return errorMsg;
    }

    public void setErrorMsg(Clob errorMsg) {
        this.errorMsg = errorMsg;
    }

    public Long convertBigDecimalToLong(Object value) {

        if (value == null) {
            return null;
        }

        BigDecimal convertedValue = (BigDecimal) value;
        return convertedValue.longValue();
    }
}
