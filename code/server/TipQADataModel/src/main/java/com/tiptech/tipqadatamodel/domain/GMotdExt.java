// LINT_TAG 49CF1B8CAEA1BA938CFF10FB27DC2377E0609CC503C203111EDA5A5C85D0AE05
package com.tiptech.tipqadatamodel.domain;


import com.fasterxml.jackson.annotation.JsonIgnore;

public class GMotdExt extends DomainBase {


     private long GMotdPk;
     private long motdSn;
     private String businessUnit;
     private String appliesToApq;
    // private String appliesToRsk;
    private String appliesToFme;
    private String appliesToGtStockRooms;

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

//    public String getAppliesToRsk() {
//        return appliesToRsk;
//    }
//
//    public void setAppliesToRsk(String appliesToRsk) {
//        this.appliesToRsk = appliesToRsk;
//    }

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

}


