// LINT_TAG 19D7D85E8AFC79F0CA8732EE3AD2CED77DFAFD987DE538CD4BDAF2AD950DD497
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

import java.util.TimeZone;

public class GBusinessUnitExt {

    private long GBusinessUnitPk;
    private String businessUnit;
    private long businessUnitRev;
    private String timeZoneId;
    private String sendLaborChargingDataExt;
    private String sftUsername;
    private String sftPassword;
    private String sftApiBaseUrl;
    private String sftApiKey;
    private String hostMatConsumption;
    private String sfeActionItemEmailTemplate;
    private String activateAcByProgCode;
    private String enableExternalLink;
    private String agentServer;

    private String sfeClockOnAutoPrompt;
    private String prvntNonHostStepLaborChrg;

    private String enableEmailAgent;
    private String suppHostOrderForWip;
    private String suppHostOrderForCompleted;
    private String dfltItemType;

    @JsonIgnore
    private GBusinessUnit gBusinessUnit;

    public GBusinessUnitExt() {
        timeZoneId = TimeZone.getDefault().getID();
    }


    public long getGBusinessUnitPk() {
        return GBusinessUnitPk;
    }

    public void setGBusinessUnitPk(long GBusinessUnitPk) {
        this.GBusinessUnitPk = GBusinessUnitPk;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getBusinessUnitRev() {
        return businessUnitRev;
    }

    public void setBusinessUnitRev(long businessUnitRev) {
        this.businessUnitRev = businessUnitRev;
    }

    public String getTimeZoneId() {
        return timeZoneId;
    }

    public void setTimeZoneId(String timeZoneId) {
        this.timeZoneId = timeZoneId;
    }

    public GBusinessUnit getgBusinessUnit() {
        return gBusinessUnit;
    }

    public void setgBusinessUnit(GBusinessUnit gBusinessUnit) {
        this.gBusinessUnit = gBusinessUnit;
    }

    public String getSendLaborChargingDataExt() {
        return sendLaborChargingDataExt;
    }

    public void setSendLaborChargingDataExt(String sendLaborChargingDataExt) {
        this.sendLaborChargingDataExt = sendLaborChargingDataExt;
    }

    public String getSftUsername() {
        return sftUsername;
    }

    public void setSftUsername(String sftUsername) {
        this.sftUsername = sftUsername;
    }

    public String getSftPassword() {
        return sftPassword;
    }

    public void setSftPassword(String sftPassword) {
        this.sftPassword = sftPassword;
    }

    public String getSftApiBaseUrl() {
        return sftApiBaseUrl;
    }

    public void setSftApiBaseUrl(String sftApiBaseUrl) {
        this.sftApiBaseUrl = sftApiBaseUrl;
    }

    public String getSftApiKey() {
        return sftApiKey;
    }

    public void setSftApiKey(String sftApiKey) {
        this.sftApiKey = sftApiKey;
    }
    public String getHostMatConsumption() { return hostMatConsumption; }

    public void setHostMatConsumption(String hostMatConsumption) {
        this.hostMatConsumption = hostMatConsumption;
    }

    public String getSfeActionItemEmailTemplate() {
        return sfeActionItemEmailTemplate;
    }

    public void setSfeActionItemEmailTemplate(String sfeActionItemEmailTemplate) {
        this.sfeActionItemEmailTemplate = sfeActionItemEmailTemplate;
    }
    public String getActivateAcByProgCode() {
        return activateAcByProgCode;
    }

    public void setActivateAcByProgCode(String activateAcByProgCode) {
        this.activateAcByProgCode = activateAcByProgCode;
    }
    public String getEnableExternalLink() {
        return enableExternalLink;
    }

    public void setEnableExternalLink(String enableExternalLink) {
        this.enableExternalLink = enableExternalLink;
    }

    public String getAgentServer() {
        return agentServer;
    }

    public void setAgentServer(String agentServer) {
        this.agentServer = agentServer;
    }
    public String getSfeClockOnAutoPrompt() {
        return sfeClockOnAutoPrompt;
    }

    public void setSfeClockOnAutoPrompt(String sfeClockOnAutoPrompt) {
        this.sfeClockOnAutoPrompt = sfeClockOnAutoPrompt;
    }

    public String getPrvntNonHostStepLaborChrg() {
        return prvntNonHostStepLaborChrg;
    }

    public void setPrvntNonHostStepLaborChrg(String prvntNonHostStepLaborChrg) {
        this.prvntNonHostStepLaborChrg = prvntNonHostStepLaborChrg;
    }

    public String getEnableEmailAgent() {
        return enableEmailAgent;
    }

    public void setEnableEmailAgent(String enableEmailAgent) {
        this.enableEmailAgent = enableEmailAgent;
    }

    public String getSuppHostOrderForWip() {
        return suppHostOrderForWip;
    }

    public void setSuppHostOrderForWip(String suppHostOrderForWip) {
        this.suppHostOrderForWip = suppHostOrderForWip;
    }

    public String getSuppHostOrderForCompleted() {
        return suppHostOrderForCompleted;
    }

    public void setSuppHostOrderForCompleted(String suppHostOrderForCompleted) {
        this.suppHostOrderForCompleted = suppHostOrderForCompleted;
    }

    public String getDfltItemType() {
        return dfltItemType;
    }

    public void setDfltItemType(String dfltItemType) {
        this.dfltItemType = dfltItemType;
    }
}
