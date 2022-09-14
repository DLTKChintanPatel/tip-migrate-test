// LINT_TAG E47C3DE70C7C23A339A88E37BE7002FDBEEEA351A36296C37315E6756215923B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dao.BusinessUnitHelperDAO;
import com.tiptech.tipqadatamodel.domain.AgentOptions;
import com.tiptech.tipqadatamodel.domain.InterfaceOptions;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.io.IOException;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.Date;

/**
 *
 * @author mob
 */
public class AgentInfoDTO {
    
    private long agentStatusPk;
    private long agentServersPk;
    private String agentServer;
    private long agentPk;
    private String businessUnit;
    private String mrpType;
    private String interfaceType;
    private String agentType;
    private String agentStatus;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date nextStartTime;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date lastRunTime;
    private long interfaceOptionsPk;
    private InterfaceOptions interfaceOptions;
    private long agentOprionsPk;
    private AgentOptions agentOptions;
    private String revisedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateRevised;
    private String mrpVersion;
    private Date mrpDateRevised;
    
    private String interfaceOptionsString;
    private String agentOptionsString;

    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date lastImportDate;
    private String enableAgent;

    public AgentInfoDTO() {

    }

    public AgentInfoDTO(Object[] queryResult) throws SQLException, IOException {
        this.agentStatusPk = ((BigDecimal)queryResult[0]).longValue();
        this.agentPk = ((BigDecimal)queryResult[1]).longValue();
        this.businessUnit = (String)queryResult[2];
        this.mrpType = (String)queryResult[3];
        this.interfaceType = (String)queryResult[4];
        this.agentType = (String)queryResult[5];
        this.agentStatus = (String)queryResult[6];
        this.nextStartTime = (Date)queryResult[7];
        this.lastRunTime = (Date)queryResult[8];

        if (queryResult[9] != null) {
            this.interfaceOptionsPk = ((BigDecimal)queryResult[9]).longValue();
        }


        
        //temporary fix to check for dbtype until we figure out the common solution for both oracle and mssql
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            this.interfaceOptionsString = TipUtils.clobToString(queryResult[10]);
        }
        else {
            this.interfaceOptionsString = (String)queryResult[10];
        }

        if(interfaceOptionsString == null || interfaceOptionsString.isEmpty()){
            this.interfaceOptionsString = BusinessUnitHelperDAO.getAgentOptions(this.interfaceType);
        }
        
        this.interfaceOptions = jsonToTypeOptions(InterfaceOptions.class, this.interfaceOptionsString);
        this.agentOprionsPk = ((BigDecimal)queryResult[11]).longValue();
        
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            this.agentOptionsString = TipUtils.clobToString(queryResult[12]);
        }
        else {
            this.agentOptionsString = (String)queryResult[12];
        }

        if(agentOptionsString == null || agentOptionsString.isEmpty()){
            this.agentOptionsString = BusinessUnitHelperDAO.getAgentOptions(this.agentType);
        }
        this.agentOptions = jsonToTypeOptions(AgentOptions.class, this.agentOptionsString);
        this.revisedBy = (String)queryResult[13];
        this.dateRevised = (Date)queryResult[14];
        if (queryResult.length > 15) {
            this.enableAgent = (String) queryResult[15];
        }
        if (queryResult.length > 16) {
            this.mrpVersion = (String)queryResult[16];
        }
        if (queryResult.length > 17) {
            this.mrpDateRevised = (Date) queryResult[17];
        }

    }

    public  <T> T jsonToTypeOptions(Class<T> classType, String options) throws IOException, SQLException {
        T response = null;
        if (!StringHelper.isNullorEmpty(options)) {
            //System.out.println(clobToString(obj));
            ObjectMapper mapper = new ObjectMapper();
            response = mapper.readValue(options, classType);
        }
        return response;
    }

    public long getAgentStatusPk() {
        return agentStatusPk;
    }

    public void setAgentStatusPk(long agentStatusPk) {
        this.agentStatusPk = agentStatusPk;
    }

    public long getAgentServersPk() {
        return agentServersPk;
    }

    public void setAgentServersPk(long agentServersPk) {
        this.agentServersPk = agentServersPk;
    }

    public String getAgentServer() {
        return agentServer;
    }

    public void setAgentServer(String agentServer) {
        this.agentServer = agentServer;
    }

    public long getAgentPk() {
        return agentPk;
    }

    public void setAgentPk(long agentPk) {
        this.agentPk = agentPk;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getMrpType() {
        return mrpType;
    }

    public void setMrpType(String mrpType) {
        this.mrpType = mrpType;
    }

    public String getInterfaceType() {
        return interfaceType;
    }

    public void setInterfaceType(String interfaceType) {
        this.interfaceType = interfaceType;
    }

    public String getAgentType() {
        return agentType;
    }

    public void setAgentType(String agentType) {
        this.agentType = agentType;
    }

    public String getAgentStatus() {
        return agentStatus;
    }

    public void setAgentStatus(String agentStatus) {
        this.agentStatus = agentStatus;
    }

    public Date getNextStartTime() {
        return nextStartTime;
    }

    public void setNextStartTime(Date nextStartTime) {
        this.nextStartTime = nextStartTime;
    }

    public Date getLastRunTime() {
        return lastRunTime;
    }

    public void setLastRunTime(Date lastRunTime) {
        this.lastRunTime = lastRunTime;
    }

    public long getInterfaceOptionsPk() {
        return interfaceOptionsPk;
    }

    public void setInterfaceOptionsPk(long interfaceOptionsPk) {
        this.interfaceOptionsPk = interfaceOptionsPk;
    }

    public InterfaceOptions getInterfaceOptions() {
        return interfaceOptions;
    }

    public void setInterfaceOptions(InterfaceOptions interfaceOptions) {
        this.interfaceOptions = interfaceOptions;
    }

    public long getAgentOptionsPk() {
        return agentOprionsPk;
    }

    public void setAgentOptionsPk(long agentOptionsPk) {
        this.agentOprionsPk = agentOptionsPk;
    }

    public AgentOptions getAgentOptions() {
        return agentOptions;
    }

    public void setAgentOptions(AgentOptions agentOptions) {
        this.agentOptions = agentOptions;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public String getInterfaceOptionsString() {
        return interfaceOptionsString;
    }

    public void setInterfaceOptionsString(String interfaceOptionsString) {
        this.interfaceOptionsString = interfaceOptionsString;
    }

    public String getAgentOptionsString() {
        return agentOptionsString;
    }

    public void setAgentOptionsString(String agentOptionsString) {
        this.agentOptionsString = agentOptionsString;
    }
    
    public long getAgentOprionsPk() {
        return agentOprionsPk;
    }

    public void setAgentOprionsPk(long agentOprionsPk) {
        this.agentOprionsPk = agentOprionsPk;
    }

    public String getMrpVersion() {
        return mrpVersion;
    }

    public void setMrpVersion(String mrpVersion) {
        this.mrpVersion = mrpVersion;
    }
    
    public Date getLastImportDate() {
        return lastImportDate;
    }

    public String getEnableAgent() {
        return enableAgent;
    }

    public void setEnableAgent(String enableAgent) {
        this.enableAgent = enableAgent;
    }

    public void setLastImportDate(Date lastImportDate) {
        this.lastImportDate = lastImportDate;
    }

    public Date getMrpDateRevised() {
        return mrpDateRevised;
    }

    public void setMrpDateRevised(Date mrpDateRevised) {
        this.mrpDateRevised = mrpDateRevised;
    }

    @Override
    public String toString() {
        return "AgentInfoDTO{" +
                "agentStatusPk=" + agentStatusPk +
                ", agentServersPk=" + agentServersPk +
                ", agentServer='" + agentServer + '\'' +
                ", agentPk=" + agentPk +
                ", businessUnit='" + businessUnit + '\'' +
                ", mrpType='" + mrpType + '\'' +
                ", interfaceType='" + interfaceType + '\'' +
                ", agentType='" + agentType + '\'' +
                ", agentStatus='" + agentStatus + '\'' +
                ", nextStartTime=" + nextStartTime +
                ", lastRunTime=" + lastRunTime +
                ", interfaceOptionsPk=" + interfaceOptionsPk +
                ", interfaceOptions=" + interfaceOptions +
                ", agentOprionsPk=" + agentOprionsPk +
                ", agentOptions=" + agentOptions +
                ", revisedBy='" + revisedBy + '\'' +
                ", dateRevised=" + dateRevised +
                ", mrpVersion='" + mrpVersion + '\'' +
                ", mrpDateRevised=" + mrpDateRevised +
                ", interfaceOptionsString='" + interfaceOptionsString + '\'' +
                ", agentOptionsString='" + agentOptionsString + '\'' +
                ", lastImportDate=" + lastImportDate +
                '}';
    }
}
