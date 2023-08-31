package com.tiptech.tipqadatamodel.domain;

public class AmTypeToPfCodeRel extends DomainBase {
    private String amType;
    private String pfCode;
    private String businessUnit;
    private String origBusinessUnit;
    private long amTypeToPfCodeRelPk;

    public String getAmType() {
        return amType;
    }

    public void setAmType(String amType) {
        this.amType = amType;
    }

    public String getPfCode() {
        return pfCode;
    }

    public void setPfCode(String pfCode) {
        this.pfCode = pfCode;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }

    public long getAmTypeToPfCodeRelPk() {
        return amTypeToPfCodeRelPk;
    }

    public void setAmTypeToPfCodeRelPk(long amTypeToPfCodeRelPk) {
        this.amTypeToPfCodeRelPk = amTypeToPfCodeRelPk;
    }
}
