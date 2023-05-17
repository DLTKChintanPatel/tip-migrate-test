// LINT_TAG F77C0FADA5A31AE4AE38FA9CF1936EA8D009B5EDAAEEDA5A8FF9FEDCB4AC44EA
package com.tiptech.tipqadatamodel.domain;

public class ApqTypeRptTypeRel extends DomainBase {
    private long apqTypeRptTypeRelPk;
    private String apqType;
    private String apqRptType;
    private String businessUnit;
    private String origBusinessUnit;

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

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }

    public String getParentRecordBusinessUnitKey() {
        return apqType + '-' + businessUnit;
    }

}