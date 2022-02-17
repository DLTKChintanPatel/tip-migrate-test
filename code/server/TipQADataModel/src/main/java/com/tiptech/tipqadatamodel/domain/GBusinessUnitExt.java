// LINT_TAG EAD16D89D1E19AFF4EEF2E3ACAC3F309B6A6C73AEF88D274DBA21CECBC6BDC9B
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

}
