// LINT_TAG E370461EA720BC58840E281BDA72698ECD025C0D1C323C796135A6C14468006F
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class GLoggedInUsers extends DomainBase {
    private long gLoggedInUsersPk;
    private String loginid;
    private String businessUnit;
    private String machine;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date connectTime;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date lastActive;
    private String sessionId;
    private String workflow;
    private String readOnly;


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

    public String getWorkflow() {
        return workflow;
    }

    public void setWorkflow(String workflow) {
        this.workflow = workflow;
    }

    public String getReadOnly() {
        return readOnly;
    }

    public void setReadOnly(String readOnly) {
        this.readOnly = readOnly;
    }
}
