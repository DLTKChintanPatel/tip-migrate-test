// LINT_TAG 205223A9A26FB35A0FAFF7C97AB71747DD15F88522D406FB9DBDB2001440C03B
package com.tiptech.tipqadatamodel.domain;


public class FmeTaskPlanTmplt extends DomainBase {
    private long fmeTypeTaskPlanTmpltPk;
    private String fmeType;
    private String templateName;
    private String businessUnit;

    public long getFmeTypeTaskPlanTmpltPk() {
        return fmeTypeTaskPlanTmpltPk;
    }

    public void setFmeTypeTaskPlanTmpltPk(long fmeTypeTaskPlanTmpltPk) {
        this.fmeTypeTaskPlanTmpltPk = fmeTypeTaskPlanTmpltPk;
    }

    public String getFmeType() {
        return fmeType;
    }

    public void setFmeType(String fmeType) {
        this.fmeType = fmeType;
    }

    public String getTemplateName() {
        return templateName;
    }

    public void setTemplateName(String templateName) {
        this.templateName = templateName;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}