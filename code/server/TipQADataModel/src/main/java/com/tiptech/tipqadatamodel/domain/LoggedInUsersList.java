// LINT_TAG D53BEF2996BF24472FE5F79AEF58ECFB01DF92BB783B2A5517D168C32062BF89
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

public class LoggedInUsersList {
    private String loginId;
    private String businessUnit;
    private String machine;
    private Date connectTime;
    private Date lastActive;

    public LoggedInUsersList() {
    }

    public LoggedInUsersList(String loginId, String businessUnit, String machine, Date connectTime, Date lastActive) {
        this.loginId = loginId;
        this.businessUnit = businessUnit;
        this.machine = machine;
        this.connectTime = connectTime;
        this.lastActive = lastActive;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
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
