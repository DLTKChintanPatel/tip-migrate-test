// LINT_TAG A49AF9F0FAE7076277A5A2055EFD12FA7A0A26DC20BA395ACD4A958DA1735DDA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.io.IOException;
import java.math.BigDecimal;
import java.sql.Clob;
import java.sql.SQLException;
import java.util.Date;
import java.util.List;
import javax.persistence.Basic;
import javax.persistence.Column;
import javax.persistence.FetchType;
import javax.persistence.Lob;
import javax.xml.bind.annotation.XmlRootElement;

/**
 *
 * @author mob
 */
@XmlRootElement(name = "StgBase")
public class StgBase extends DomainBase {
 
    private EnumTypes.AGENT_STAT agentStat;

    private String businessUnit;
    private String rStatus;
    private String transType;
    private Integer errorCode;
    
    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "ERROR_MSG", columnDefinition = "CLOB", nullable = true)
    private Clob errorMsgClob;
    
    // Non-DB field
    private String errorMsg;
    
    public StgBase() {
        setAgentStat(EnumTypes.AGENT_STAT.SUCCESS);
    }

    public void generateDefaultValues(AgentInfoDTO agentInfo) {
        this.setTransType("A");
        this.setrStatus("A");
        this.setBusinessUnit(agentInfo.getBusinessUnit());
    }
    
    public String validate(String propName, String value, int length, boolean required, long logId, 
            AgentInfoDTO agentInfo, AgentLog agentLog, Date currentTime, List<AgentLogDTO> list) throws SQLException, IOException {
        String response = value;
        
        try {
            if (StringHelper.isNullorEmpty(value) && required) {
                setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
                list.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR.getValue(),
                        "NULL value not allowed for property: " + propName, currentTime));
            }
            else if (!StringHelper.isNullorEmpty(value) && value.length() > length) {
                setAgentStat(EnumTypes.AGENT_STAT.WARNING);
                response = value.substring(0, length-1);
                list.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING.getValue(),
                        String.format("Trimming value for property '%s' from '%s' to '%s'", propName, value, response), currentTime));
            }
        }
        catch (Exception e) {
            list.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION.getValue(),
                    "StgBase.validate Exception: " + e.getMessage(), currentTime));
        }

        return response;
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
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, 
                    "StgBase.validate Exception: " + e.getMessage(), stackTrace);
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

    public Integer getErrorCode() {
        return errorCode;
    }

    public void setErrorCode(Integer errorCode) {
        this.errorCode = errorCode;
        if(errorCode == null || errorCode == 0) {
            this.agentStat = EnumTypes.AGENT_STAT.SUCCESS;
        }
        else if(errorCode == 1) {
            this.agentStat = EnumTypes.AGENT_STAT.WARNING;
        }
        else if(errorCode == 2) {
            this.agentStat = EnumTypes.AGENT_STAT.FAILURE;
        }
    }

    public String getErrorMsg() {
        return errorMsg;
    }

    public void setErrorMsg(String errorMsg) throws SQLException {
        this.errorMsg = errorMsg;
        this.errorMsgClob = stringToClob(errorMsg);
    }

    public Clob getErrorMsgClob() {
        return errorMsgClob;
    }

    public void setErrorMsgClob(Clob errorMsgClob) throws SQLException {
        this.errorMsgClob = errorMsgClob;
        this.errorMsg = clobToString(errorMsgClob);
    }

    public Long convertBigDecimalToLong(Object value) {

        if (value == null) {
            return null;
        }

        BigDecimal convertedValue = (BigDecimal) value;
        return convertedValue.longValue();
    }
    
    public Clob stringToClob(String str) throws SQLException {
        Clob clobObject = null;
        if (str != null) {
            clobObject = new javax.sql.rowset.serial.SerialClob(str.toCharArray());
        }
        return clobObject;
    }

    public String clobToString(Clob clobObject) throws SQLException {
        String str = "";
        if (clobObject != null) {
            str = clobObject.getSubString(1, (int) clobObject.length());
        }
        return str;
    }
}
