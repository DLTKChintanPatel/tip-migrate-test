// LINT_TAG 5649597D11BD879867844EF9C6FFCE2372ACD9EFEF5B1DE238E7173C02B4E96D
package com.tiptech.tipqadatamodel.domain;


public class RskTaskPlanTmplt extends DomainBase {
    private long rskTypeTaskPlanTmpltPk;
    private String apqType;
    private String templateName;
    private String businessUnit;

    public long getApqTypeTaskPlanTmpltPk() {
        return rskTypeTaskPlanTmpltPk;
    }

    public void setApqTypeTaskPlanTmpltPk(long apqTypeTaskPlanTmpltPk) {
        this.rskTypeTaskPlanTmpltPk = apqTypeTaskPlanTmpltPk;
    }

    public String getApqType() {
        return apqType;
    }

    public void setApqType(String apqType) {
        this.apqType = apqType;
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