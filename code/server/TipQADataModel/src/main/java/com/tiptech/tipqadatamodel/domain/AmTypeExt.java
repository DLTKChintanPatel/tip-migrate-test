// LINT_TAG E080AE4D02362898595D9DBBDF89CE7AEADCE4467CCE61021542AB40284B5B1E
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

@Entity
@Table(name = "AM_TYPE_EXT")
public class AmTypeExt extends DomainBase {
    
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "AM_TYPE_PK")
    private long amTypePk;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "AUDIT_TYPE_CODE", nullable = false, length = 10)
    private String auditTypeCode;
    @Column(name = "TYPE_REV", nullable = false)
    private long typeRev;
    @Column(name = "NOTI_TEMPLT_WARN_USER", length = 100)
    private String notiTempltWarnUser;
    @Column(name = "NOTI_TEMPLT_ASSIGNED", length = 100)
    private String notiTempltAssigned;
    @Column(name = "NOTI_TEMPLT_TO_BE_AUDITED", length = 100)
    private String notiTempltAudited;
    @Column(name = "NOTI_TEMPLT_ESCALATION", length = 100)
    private String notiTempltEscalation;
    @Column(name = "USE_AM_TYPE_PASS_FAIL_CODE_REL", nullable = false, length = 1)
    private String useAmTypePassFailCodeRel;
    @JsonIgnore
    @Transient
    private AmType amType;
    
    public AmTypeExt() {
        this.notiTempltWarnUser = "Default AM Notification Template";
        this.notiTempltAssigned = "Default AM Notification Template";
        this.notiTempltAudited = "Default AM Notification Template";
        this.notiTempltEscalation = "Default AM Notification Template";
        this.useAmTypePassFailCodeRel = "F";
    }

    public long getAmTypePk() {
        return amTypePk;
    }

    public void setAmTypePk(long amTypePk) {
        this.amTypePk = amTypePk;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAuditTypeCode() {
        return auditTypeCode;
    }

    public void setAuditTypeCode(String auditTypeCode) {
        this.auditTypeCode = auditTypeCode;
    }

    public long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(long typeRev) {
        this.typeRev = typeRev;
    }

    public String getNotiTempltWarnUser() {
        return notiTempltWarnUser;
    }

    public void setNotiTempltWarnUser(String notiTempltWarnUser) {
        this.notiTempltWarnUser = notiTempltWarnUser;
    }

    public String getNotiTempltAssigned() {
        return notiTempltAssigned;
    }

    public void setNotiTempltAssigned(String notiTempltAssigned) {
        this.notiTempltAssigned = notiTempltAssigned;
    }

    public String getNotiTempltAudited() {
        return notiTempltAudited;
    }

    public void setNotiTempltAudited(String notiTempltAudited) {
        this.notiTempltAudited = notiTempltAudited;
    }

    public String getNotiTempltEscalation() {
        return notiTempltEscalation;
    }

    public void setNotiTempltEscalation(String notiTempltEscalation) {
        this.notiTempltEscalation = notiTempltEscalation;
    }

    public String getUseAmTypePassFailCodeRel() {
        return useAmTypePassFailCodeRel;
    }

    public void setUseAmTypePassFailCodeRel(String useAmTypePassFailCodeRel) {
        this.useAmTypePassFailCodeRel = useAmTypePassFailCodeRel;
    }

    public AmType getAmType() {
        return amType;
    }

    public void setAmType(AmType amType) {
        this.amType = amType;
    }
    
}