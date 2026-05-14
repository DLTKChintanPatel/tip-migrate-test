// LINT_TAG E370461EA720BC58840E281BDA72698ECD025C0D1C323C796135A6C14468006F
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "G_LOGGED_IN_USERS")
public class GLoggedInUsers extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_LOGGED_IN_USERS_PK")
    private long gLoggedInUsersPk;
    @Column(name = "LOGINID", nullable = false, length = 8)
    private String loginid;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "MACHINE", length = 50)
    private String machine;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "CONNECT_TIME", length = 8)
    private Date connectTime;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "LAST_ACTIVE", length = 8)
    private Date lastActive;
    @Column(name = "SESSION_ID", nullable = false, length = 100)
    private String sessionId;
    @Column(name = "WORKFLOW", length = 8)
    private String workflow;
    @Column(name = "READ_ONLY", length = 1)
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