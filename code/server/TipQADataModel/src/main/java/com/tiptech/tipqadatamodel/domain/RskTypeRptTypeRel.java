// LINT_TAG DB675FD41E422842CB784128A131250525689A889E173E6FC6FF9FB55694BCFC
package com.tiptech.tipqadatamodel.domain;

public class RskTypeRptTypeRel extends DomainBase {
    private long rskTypeRptTypeRelPk;
    private String rskType;
    private String rskRptType;
    private String businessUnit;

    public long getRskTypeRptTypeRelPk() {
        return rskTypeRptTypeRelPk;
    }

    public void setRskTypeRptTypeRelPk(long rskTypeRptTypeRelPk) {
        this.rskTypeRptTypeRelPk = rskTypeRptTypeRelPk;
    }

    public String getRskType() {
        return rskType;
    }

    public void setRskType(String rskType) {
        this.rskType = rskType;
    }

    public String getRskRptType() {
        return rskRptType;
    }

    public void setRskRptType(String rskRptType) {
        this.rskRptType = rskRptType;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}