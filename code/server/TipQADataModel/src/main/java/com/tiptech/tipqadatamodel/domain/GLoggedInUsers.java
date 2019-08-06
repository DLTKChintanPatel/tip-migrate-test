// LINT_TAG EEB1CE51BC94804286BC44347933DD52E5A86858C4DF73DE91A2C878BEDDFCB6
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

public class GLoggedInUsers extends DomainBase {
    private long gLoggedInUsersPk;
    private String loginid;
    private String businessUnit;
    private String machine;
    private Date connectTime;
    private Date lastActive;
    private String sessionId;


    public GLoggedInUsers() {
    }

    public GLoggedInUsers(long gLoggedInUsersPk, String loginid, String businessUnit, String machine, Date connectTime, Date lastActive, String sessionId) {
        this.gLoggedInUsersPk = gLoggedInUsersPk;
        this.loginid = loginid;
        this.businessUnit = businessUnit;
        this.machine = machine;
        this.connectTime = connectTime;
        this.lastActive = lastActive;
        this.sessionId = sessionId;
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

    public String getSessionId() {
        return sessionId;
    }

    public void setSessionId(String sessionId) {
        this.sessionId = sessionId;
    }
}
