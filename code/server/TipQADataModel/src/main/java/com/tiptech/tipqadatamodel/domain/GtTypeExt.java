// LINT_TAG 18D0AB72D543C6AD80A6D35CFF79CB4331F5A746D0F7313C85258A9BC5D6821D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author cbp
 */
@Entity
@Table(name = "GT_TYPE_EXT")
public class GtTypeExt {
    
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "GT_TYPE_PK")
    private long gtTypePk;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "TYPE_REV", nullable = false)
    private long typeRev;
    @Column(name = "GTYPE", nullable = false, length = 4)
    private String gtype;
    @Column(name = "NOTI_TEMPLT_WARN_USER", length = 100)
    private String notiTempltWarnUser;
    @Column(name = "NOTI_TEMPLT_ESCALATION", length = 100)
    private String notiTempltEscalation;
    @Column(name = "GT_PRG_NOTIF_TEMPLT", length = 100)
    private String gtPrgNotifTemplt;
    @JsonIgnore
    @Transient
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