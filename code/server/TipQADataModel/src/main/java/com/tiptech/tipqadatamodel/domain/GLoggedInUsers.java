// LINT_TAG DC920DDD2BADB83179A62D201046750C8769D1CB6F0CD7D5494B61164A03A7EA
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

public class GLoggedInUsers extends DomainBase {
    private long gLoggedInUsersPk;
    private String loginid;
    private String businessUnit;
    private String machine;
    private Date connectTime;
    private Date lastActive;

    public GLoggedInUsers() {
    }

    public GLoggedInUsers(long gLoggedInUsersPk, String loginid, String businessUnit, String machine, Date connectTime, Date lastActive) {
        this.gLoggedInUsersPk = gLoggedInUsersPk;
        this.loginid = loginid;
        this.businessUnit = businessUnit;
        this.machine = machine;
        this.connectTime = connectTime;
        this.lastActive = lastActive;
    }

    public long getgLoggedInUsersPk() {
        return gLoggedInUsersPk;
    }

    public void setgLoggedInUsersPk(long gLoggedInUsersPk) {
        this.gLoggedInUsersPk = gLoggedInUsersPk;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getMachine() {
        return machine;
    }

    public void setMachine(String machine) {
        this.machine = machine;
    }

    public Date getConnectTime() {
        return connectTime;
    }

    public void setConnectTime(Date connectTime) {
        this.connectTime = connectTime;
    }

    public Date getLastActive() {
        return lastActive;
    }

    public void setLastActive(Date lastActive) {
        this.lastActive = lastActive;
    }
}
