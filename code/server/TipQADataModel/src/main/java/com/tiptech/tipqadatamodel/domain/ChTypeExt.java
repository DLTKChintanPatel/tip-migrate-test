// LINT_TAG 4E5DC5546C4B52ED12E2BF1B3725C90ABB0FDC758F78EE361DD1E9FA24F5FBD9

package com.tiptech.tipqadatamodel.domain;


public class ChTypeExt{
    private long chTypePk;
    private String businessUnit;
    private String typeCode;
    private String useEmailForCh;
    private String notiTempltEscalation;
    private String notiTempltWarnUser;
    private String notiTempltReassigned;
    private long typeRev;

    public long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(long typeRev) {
        this.typeRev = typeRev;
    }

    private ChType chType;

    public ChType getChType() {
        return chType;
    }

    public void setChType(ChType chType) {
        this.chType = chType;
    }

    public long getChTypePk() {
        return chTypePk;
    }

    public void setChTypePk(long chTypePk) {
        this.chTypePk = chTypePk;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getTypeCode() {
        return typeCode;
    }

    public void setTypeCode(String typeCode) {
        this.typeCode = typeCode;
    }

    public String getUseEmailForCh() {
        return useEmailForCh;
    }

    public void setUseEmailForCh(String useEmailForCh) {
        this.useEmailForCh = useEmailForCh;
    }

    public String getNotiTempltEscalation() {
        return notiTempltEscalation;
    }

    public void setNotiTempltEscalation(String notiTempltEscalation) {
        this.notiTempltEscalation = notiTempltEscalation;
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
}
