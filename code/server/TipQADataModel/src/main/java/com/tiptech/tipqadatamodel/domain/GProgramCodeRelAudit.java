// LINT_TAG 412BB71CACBBFE41AF65A34A8D7F1C8C0FC760897699C851DABD48C838DB0BB4
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

public class GProgramCodeRelAudit {
    private String loginid;
    private String programCode;
    private String recordStatus;
    private String businessUnit;
    private long GProgramCodeRelAuditPk;
    private Date dateModified;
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
