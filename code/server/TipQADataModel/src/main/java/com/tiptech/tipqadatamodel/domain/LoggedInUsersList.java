// LINT_TAG A337935252AB4083E697CAA25B2FE281C8D92B9855CE958F6808B649353B19BF
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

public class LoggedInUsersList {
    private String loginId;
    private String businessUnit;
    private String machine;
    private Date connectTime;
    private Date lastActive;
    private String firstName;
    private String lastName;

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

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }
}
