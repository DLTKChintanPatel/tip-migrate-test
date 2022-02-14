// LINT_TAG 34D3D2D10DF6DA9673ECB08FF373D54E8EE8258D0E93466EF008957D7626C4BB

package com.tiptech.tipqadatamodel.domain;


import com.fasterxml.jackson.annotation.JsonIgnore;

public class DmTypeExtHist extends DomainBase {
    private long dmTypeHistPk;
    private long dmTypePk;
    private long typeRev;
    private String businessUnit;
    private String dmTypeCode;
    private String useEmailForDm;
    private String notiTempltWarnUser;
    private String notiTempltReassigned;
    private String notiTempltEscalation;
    private String requireCompleteCm;
    private String lockProgramFld;
    private String programValidate;

    // one-to-one
    @JsonIgnore
    private DmTypeHist dmTypeHist;


    public DmTypeExtHist() {
        this.notiTempltWarnUser = "Default DM Escalation Template";
        this.notiTempltEscalation = "Default DM Escalation Template";
        this.notiTempltReassigned = "Default DM Notification Template";
    }

    public long getDmTypeHistPk() {
        return dmTypeHistPk;
    }

    public void setDmTypeHistPk(long dmTypeHistPk) {
        this.dmTypeHistPk = dmTypeHistPk;
    }

    public long getDmTypePk() {
        return dmTypePk;
    }

    public void setDmTypePk(long dmTypePk) {
        this.dmTypePk = dmTypePk;
    }

    public long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(long typeRev) {
        this.typeRev = typeRev;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getDmTypeCode() {
        return dmTypeCode;
    }

    public void setDmTypeCode(String dmTypeCode) {
        this.dmTypeCode = dmTypeCode;
    }

    public String getUseEmailForDm() {
        return useEmailForDm;
    }

    public void setUseEmailForDm(String useEmailForDm) {
        this.useEmailForDm = useEmailForDm;
    }

    public String getNotiTempltWarnUser() {
        return notiTempltWarnUser;
    }

    public void setNotiTempltWarnUser(String notiTempltWarnUser) {
        this.notiTempltWarnUser = notiTempltWarnUser;
    }

    public String getNotiTempltReassigned() {
        return notiTempltReassigned;
    }

    public void setNotiTempltReassigned(String notiTempltReassigned) {
        this.notiTempltReassigned = notiTempltReassigned;
    }

    public String getNotiTempltEscalation() {
        return notiTempltEscalation;
    }

    public void setNotiTempltEscalation(String notiTempltEscalation) {
        this.notiTempltEscalation = notiTempltEscalation;
    }

    public DmTypeHist getDmTypeHist() {
        return dmTypeHist;
    }

    public void setDmTypeHist(DmTypeHist dmTypeHist) {
        this.dmTypeHist = dmTypeHist;
    }

    public String getRequireCompleteCm() {
        return requireCompleteCm;
    }

    public void setRequireCompleteCm(String requireCompleteCm) {
        this.requireCompleteCm = requireCompleteCm;
    }

    public String getLockProgramFld() {
        return lockProgramFld;
    }

    public void setLockProgramFld(String lockProgramFld) {
        this.lockProgramFld = lockProgramFld;
    }

    public String getProgramValidate() {
        return programValidate;
    }

    public void setProgramValidate(String programValidate) {
        this.programValidate = programValidate;
    }
}
