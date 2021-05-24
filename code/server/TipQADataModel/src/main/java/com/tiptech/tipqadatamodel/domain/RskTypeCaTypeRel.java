// LINT_TAG 3ACCFFE503B11F9AA43DF56D0D58E435152A7897369203B32830AD9EBDB6E94
package com.tiptech.tipqadatamodel.domain;

public class RskTypeCaTypeRel extends DomainBase {
    private long rskTypeCaTypeRelPk;
    private String rskType;
    private String caType;
    private String businessUnit;

    public RskTypeCaTypeRel() {
    }

    public long getRskTypeCaTypeRelPk() {
        return rskTypeCaTypeRelPk;
    }

    public void setRskTypeCaTypeRelPk(long rskTypeCaTypeRelPk) {
        this.rskTypeCaTypeRelPk = rskTypeCaTypeRelPk;
    }

    public String getRskType() {
        return rskType;
    }

    public void setRskType(String rskType) {
        this.rskType = rskType;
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