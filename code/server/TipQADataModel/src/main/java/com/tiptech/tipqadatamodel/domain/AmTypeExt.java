// LINT_TAG E080AE4D02362898595D9DBBDF89CE7AEADCE4467CCE61021542AB40284B5B1E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

public class AmTypeExt extends DomainBase {
    
    private long amTypePk;
    private String businessUnit;
    private String auditTypeCode;
    private long typeRev;
    private String notiTempltWarnUser;
    private String notiTempltAssigned;
    private String notiTempltAudited;
    private String notiTempltEscalation;
    private String useAmTypePassFailCodeRel;
    @JsonIgnore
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
