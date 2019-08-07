// LINT_TAG 86A78D9BFDDA15B06C6C609C358D7992363E0637E88BEDCA674993062FFBFFC5

package com.tiptech.tipqadatamodel.domain;

/**
 *
 * @author Muntasir
 */

public class DmTypeExt extends DomainBase {
    private long dmTypePk;
    private String businessUnit;
    private String dmTypeCode;
    private String useEmailForDm;
    private String notiTempltWarnUser;
    private String notiTempltReassigned;
    private String notiTempltEscalation;

    private DmType dmType;

    public DmTypeExt() {
        this.notiTempltWarnUser = "Default DM Escalation Template";
        this.notiTempltEscalation = "Default DM Escalation Template";
        this.notiTempltReassigned = "Default DM Notification Template";
    }

    public long getDmTypePk() {
        return dmTypePk;
    }

    public void setDmTypePk(long dmTypePk) {
        this.dmTypePk = dmTypePk;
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

    public DmType getDmType() {
        return dmType;
    }

    public void setDmType(DmType dmType) {
        this.dmType = dmType;
    }
}
