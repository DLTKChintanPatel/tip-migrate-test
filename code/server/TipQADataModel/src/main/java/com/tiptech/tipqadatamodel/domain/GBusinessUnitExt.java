// LINT_TAG 19D7D85E8AFC79F0CA8732EE3AD2CED77DFAFD987DE538CD4BDAF2AD950DD497
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

import java.util.TimeZone;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "G_BUSINESS_UNIT_EXT")
public class GBusinessUnitExt {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_BUSINESS_UNIT_PK")
    private long GBusinessUnitPk;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "BUSINESS_UNIT_REV", nullable = false)
    private long businessUnitRev;
    @Column(name = "TIME_ZONE_ID", nullable = false, length = 35)
    private String timeZoneId;
    @Column(name = "SEND_LABOR_CHARGING_DATA_EXT", nullable = false, length = 1)
    private String sendLaborChargingDataExt;
    @Column(name = "SFT_USERNAME", length = 64)
    private String sftUsername;
    @Column(name = "SFT_PASSWORD", length = 255)
    private String sftPassword;
    @Column(name = "SFT_API_BASE_URL", length = 255)
    private String sftApiBaseUrl;
    @Column(name = "SFT_API_KEY", length = 255)
    private String sftApiKey;
    @Column(name = "HOST_MAT_CONSUMPTION", nullable = false, length = 1)
    private String hostMatConsumption;
    @Column(name = "SFE_ACTION_ITEM_EMAIL_TEMPLT", length = 100)
    private String sfeActionItemEmailTemplate;
    @Column(name = "ACTIVATE_AC_BY_PROG_CODE", nullable = false, length = 1)
    private String activateAcByProgCode;
    @Column(name = "ENABLE_EXTERNAL_LINK", nullable = false, length = 1)
    private String enableExternalLink;
    @Column(name = "AGENT_SERVER", length = 64)
    private String agentServer;

    @Column(name = "SFE_CLOCK_ON_AUTO_PROMPT", length = 1)
    private String sfeClockOnAutoPrompt;
    @Column(name = "PRVNT_NON_HOST_STEP_LABOR_CHRG", nullable = false, length = 1)
    private String prvntNonHostStepLaborChrg;

    @Column(name = "ENABLE_EMAIL_AGENT", nullable = false, length = 1)
    private String enableEmailAgent;
    @Column(name = "SUPP_HOST_ORDER_FOR_WIP", nullable = false, length = 1)
    private String suppHostOrderForWip;
    @Column(name = "SUPP_HOST_ORDER_FOR_COMPLETED", nullable = false, length = 1)
    private String suppHostOrderForCompleted;

    @JsonIgnore
    @Transient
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
}