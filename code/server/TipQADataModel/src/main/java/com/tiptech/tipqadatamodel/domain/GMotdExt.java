// LINT_TAG 4CBD8D03DB4BA56D7C47A56F78E32B81163056AC57A25A352B6B19863EEF0373
package com.tiptech.tipqadatamodel.domain;


import com.fasterxml.jackson.annotation.JsonIgnore;

public class GMotdExt extends DomainBase {


     private long GMotdPk;
     private long motdSn;
     private String businessUnit;
     private String appliesToApq;
    private String appliesToRsk;
    private String appliesToFme;
    private String appliesToGtStockRooms;
    private String appliesToCm;
    private String appliesToSfe;

     @JsonIgnore
     GMotd gMotd;

    public GMotdExt() {
    }

    public long getGMotdPk() {
        return GMotdPk;
    }

    public void setGMotdPk(long GMotdPk) {
        this.GMotdPk = GMotdPk;
    }

    public long getMotdSn() {
        return motdSn;
    }

    public void setMotdSn(long motdSn) {
        this.motdSn = motdSn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAppliesToApq() {
        return appliesToApq;
    }

    public void setAppliesToApq(String appliesToApq) {
        this.appliesToApq = appliesToApq;
    }

    public String getAppliesToRsk() {
        return appliesToRsk;
    }

    public void setAppliesToRsk(String appliesToRsk) {
        this.appliesToRsk = appliesToRsk;
    }

    public GMotd getgMotd() {
        return gMotd;
    }

    public void setgMotd(GMotd gMotd) {
        this.gMotd = gMotd;
    }

    public String getAppliesToFme() {
        return appliesToFme;
    }

    public void setAppliesToFme(String appliesToFme) {
        this.appliesToFme = appliesToFme;
    }

    public String getAppliesToGtStockRooms() {
        return appliesToGtStockRooms;
    }

    public void setAppliesToGtStockRooms(String appliesToGtStockRooms) {
        this.appliesToGtStockRooms = appliesToGtStockRooms;
    }

    public String getAppliesToCm() {
        return appliesToCm;
    }

    public void setAppliesToCm(String appliesToCm) {
        this.appliesToCm = appliesToCm;
    }

    public String getAppliesToSfe() {
        return appliesToSfe;
    }

    public void setAppliesToSfe(String appliesToSfe) {
        this.appliesToSfe = appliesToSfe;
    }
}


