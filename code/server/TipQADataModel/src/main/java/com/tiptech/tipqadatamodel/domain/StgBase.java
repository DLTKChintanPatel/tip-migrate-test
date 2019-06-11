// LINT_TAG 6E6EF37BF94915679BD1CAF5E3E7424F2F75112293E0E8F7B2341FD88AA3ACDB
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
import java.sql.Clob;
import java.sql.SQLException;
import java.util.Date;

/**
 *
 * @author mob
 */
public class StgBase extends DomainBase {
 
    private EnumTypes.AGENT_STAT agentStat;

    private String businessUnit;
    private String rStatus;
    private String transType;
    private Date hostLastModifiedDate;
    private Date hostLastImportDate;
    private String hostMrpType;
    private String hostOrganization;
    private Boolean errorCode;
    private Clob errorMsg;
    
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

    public Date getHostLastModifiedDate() {
        return hostLastModifiedDate;
    }

    public void setHostLastModifiedDate(Date hostLastModifiedDate) {
        this.hostLastModifiedDate = hostLastModifiedDate;
    }

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }

    public String getHostMrpType() {
        return hostMrpType;
    }

    public void setHostMrpType(String hostMrpType) {
        this.hostMrpType = hostMrpType;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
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
    
    
}
