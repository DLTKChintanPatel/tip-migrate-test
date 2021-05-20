// LINT_TAG 3ACCFFE503B11F9AA43DF56D0D58E435152A7897369203B32830AD9EBDB6E94
package com.tiptech.tipqadatamodel.domain;

public class FmeTypeCaTypeRel extends DomainBase {
    private long fmeTypeCaTypeRelPk;
    private String fmeType;
    private String caType;
    private String businessUnit;

    public FmeTypeCaTypeRel() {
    }

    public long getFmeTypeCaTypeRelPk() {
        return fmeTypeCaTypeRelPk;
    }

    public void setFmeTypeCaTypeRelPk(long fmeTypeCaTypeRelPk) {
        this.fmeTypeCaTypeRelPk = fmeTypeCaTypeRelPk;
    }

    public String getFmeType() {
        return fmeType;
    }

    public void setFmeType(String fmeType) {
        this.fmeType = fmeType;
    }

    public String getCaType() {
        return caType;
    }

    public void setCaType(String caType) {
        this.caType = caType;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}