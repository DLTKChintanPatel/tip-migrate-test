// LINT_TAG 18D0AB72D543C6AD80A6D35CFF79CB4331F5A746D0F7313C85258A9BC5D6821D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

/**
 *
 * @author cbp
 */
public class GtTypeExt {
    
    private long gtTypePk;
    private String businessUnit;
    private long typeRev;
    private String gtype;
    private String notiTempltWarnUser;
    private String notiTempltEscalation;
    private String gtPrgNotifTemplt;
    @JsonIgnore
    private GtType gtType;

    public String getGtPrgNotifTemplt() {
        return gtPrgNotifTemplt;
    }

    public void setGtPrgNotifTemplt(String gtPrgNotifTemplt) {
        this.gtPrgNotifTemplt = gtPrgNotifTemplt;
    }

    public GtTypeExt() {
        this.notiTempltWarnUser = "Default CA Escalation Template";
        this.notiTempltEscalation = "Default CA Escalation Template";
        this.gtPrgNotifTemplt = "Default GT Program Notification Template";

    }

    public long getGtTypePk() {
        return gtTypePk;
    }

    public void setGtTypePk(long gtTypePk) {
        this.gtTypePk = gtTypePk;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(long typeRev) {
        this.typeRev = typeRev;
    }

    public String getGtype() {
        return gtype;
    }

    public void setGtype(String gtype) {
        this.gtype = gtype;
    }

    public String getNotiTempltWarnUser() {
        return notiTempltWarnUser;
    }

    public void setNotiTempltWarnUser(String notiTempltWarnUser) {
        this.notiTempltWarnUser = notiTempltWarnUser;
    }

    public String getNotiTempltEscalation() {
        return notiTempltEscalation;
    }

    public void setNotiTempltEscalation(String notiTempltEscalation) {
        this.notiTempltEscalation = notiTempltEscalation;
    }

    public GtType getGtType() {
        return gtType;
    }

    public void setGtType(GtType gtType) {
        this.gtType = gtType;
    }
}
