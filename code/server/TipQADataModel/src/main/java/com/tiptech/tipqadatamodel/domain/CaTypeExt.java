// LINT_TAG 9ADFD2A9BE1A77A5680D60E86E01E9452F546649B59BA93536EE8040A6A0AF72
package com.tiptech.tipqadatamodel.domain;

/**
 *
 * @author Ashfaqul
 */

public class CaTypeExt {
    private long caTypePk;
    private String businessUnit;
    private long typeRev;
    private String typeCode;
    private String useEmailForCa;
    private String notiTempltWarnUser;
    private String notiTempltReassigned;
    private String notiTempltEscalation;

    private CaType caType;

    public CaTypeExt() {
        this.notiTempltWarnUser = "Default CA Escalation Template";
        this.notiTempltEscalation = "Default CA Escalation Template";
        this.notiTempltReassigned = "Default CA Notification Template";
    }

    public long getCaTypePk() {
        return caTypePk;
    }

    public void setCaTypePk(long caTypePk) {
        this.caTypePk = caTypePk;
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

    public String getTypeCode() {
        return typeCode;
    }

    public void setTypeCode(String typeCode) {
        this.typeCode = typeCode;
    }

    public String getUseEmailForCa() {
        return useEmailForCa;
    }

    public void setUseEmailForCa(String useEmailForCa) {
        this.useEmailForCa = useEmailForCa;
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

    public CaType getCaType() {
        return caType;
    }

    public void setCaType(CaType caType) {
        this.caType = caType;
    }
}
