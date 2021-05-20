// LINT_TAG 6D373DD68D455B399533C05F4FD864259910EC277725C3928A65F4CFC02D0A63
package com.tiptech.tipqadatamodel.domain;

public class FmeTypeRptTypeRel extends DomainBase {
    private long fmeTypeRptTypeRelPk;
    private String fmeType;
    private String fmeRptType;
    private String businessUnit;

    public long getFmeTypeRptTypeRelPk() {
        return fmeTypeRptTypeRelPk;
    }

    public void setFmeTypeRptTypeRelPk(long fmeTypeRptTypeRelPk) {
        this.fmeTypeRptTypeRelPk = fmeTypeRptTypeRelPk;
    }

    public String getFmeType() {
        return fmeType;
    }

    public void setFmeType(String fmeType) {
        this.fmeType = fmeType;
    }

    public String getFmeRptType() {
        return fmeRptType;
    }

    public void setFmeRptType(String fmeRptType) {
        this.fmeRptType = fmeRptType;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}