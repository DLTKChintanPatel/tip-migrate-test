// LINT_TAG 412BB71CACBBFE41AF65A34A8D7F1C8C0FC760897699C851DABD48C838DB0BB4
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "G_PROGRAM_CODE_REL_AUDIT")
public class GProgramCodeRelAudit {
    @Column(name = "LOGINID", nullable = false, length = 8)
    private String loginid;
    @Column(name = "PROGRAM_CODE", nullable = false, length = 20)
    private String programCode;
    @Column(name = "RECORD_STATUS", length = 10)
    private String recordStatus;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_PROGRAM_CODE_REL_AUDIT_PK")
    private long GProgramCodeRelAuditPk;
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;

    public GProgramCodeRelAudit() {

    }

    public GProgramCodeRelAudit(GProgramCodeRel gProgramCodeRel) {
        this.loginid = gProgramCodeRel.getLoginid();
        this.programCode = gProgramCodeRel.getProgramCode();
        this.recordStatus = gProgramCodeRel.getRecordStatus();
        this.businessUnit = gProgramCodeRel.getBusinessUnit();
        this.dateModified = gProgramCodeRel.getDateModified();
        this.whoModified = gProgramCodeRel.getWhoModified();
    }

    public long getGProgramCodeRelAuditPk() {
        return GProgramCodeRelAuditPk;
    }

    public void setGProgramCodeRelAuditPk(long GProgramCodeRelAuditPk) {
        this.GProgramCodeRelAuditPk = GProgramCodeRelAuditPk;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String getRecordStatus() {
        return recordStatus;
    }

    public void setRecordStatus(String recordStatus) {
        this.recordStatus = recordStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }
}