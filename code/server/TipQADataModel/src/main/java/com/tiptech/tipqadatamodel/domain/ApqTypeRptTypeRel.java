// LINT_TAG DB675FD41E422842CB784128A131250525689A889E173E6FC6FF9FB55694BCFC
package com.tiptech.tipqadatamodel.domain;

public class ApqTypeRptTypeRel extends DomainBase {
    private long apqTypeRptTypeRelPk;
    private String apqType;
    private String apqRptType;
    private String businessUnit;

    public long getApqTypeRptTypeRelPk() {
        return apqTypeRptTypeRelPk;
    }

    public void setApqTypeRptTypeRelPk(long apqTypeRptTypeRelPk) {
        this.apqTypeRptTypeRelPk = apqTypeRptTypeRelPk;
    }

    public String getApqType() {
        return apqType;
    }

    public void setApqType(String apqType) {
        this.apqType = apqType;
    }

    public String getApqRptType() {
        return apqRptType;
    }

    public void setApqRptType(String apqRptType) {
        this.apqRptType = apqRptType;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}