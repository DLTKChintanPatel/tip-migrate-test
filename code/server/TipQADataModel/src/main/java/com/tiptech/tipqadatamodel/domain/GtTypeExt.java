// LINT_TAG D36605FF286D151F8C3F84D9C3C38CF7D4D65301C164229D06E92063BBFBC815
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
    private String notiTempltProgram;
    @JsonIgnore
    private GtType gtType;

    public String getNotiTempltProgram() {
        return notiTempltProgram;
    }

    public void setNotiTempltProgram(String notiTempltProgram) {
        this.notiTempltProgram = notiTempltProgram;
    }

    public GtTypeExt() {
        this.notiTempltWarnUser = "Default CA Escalation Template";
        this.notiTempltEscalation = "Default CA Escalation Template";
        this.notiTempltProgram = "Default GT Program Notification Template";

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
