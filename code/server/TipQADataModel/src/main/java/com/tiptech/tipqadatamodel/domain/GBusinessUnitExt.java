// LINT_TAG 454DB8FFBEC08F257B2312625E5C13FA878CD0AF27A02BB7570EF00FDC7078F2
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

import java.util.TimeZone;

public class GBusinessUnitExt {

    private long GBusinessUnitPk;
    private String businessUnit;
    private long businessUnitRev;
    private String timeZoneId;
    private String sendLaborChargingDataExt;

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
}
