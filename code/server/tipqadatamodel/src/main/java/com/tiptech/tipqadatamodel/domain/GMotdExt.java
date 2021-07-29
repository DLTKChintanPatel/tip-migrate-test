// LINT_TAG F3F85E0EE7F3FC21F62D46F10A4C47A2523AFC57197BE4A7C1E137F82A84D7C9
package com.tiptech.tipqadatamodel.domain;


import com.fasterxml.jackson.annotation.JsonIgnore;

public class GMotdExt extends DomainBase {


     private long GMotdPk;
     private long motdSn;
     private String businessUnit;
     private String appliesToApq;
//     private String appliesToRsk;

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
}


