// LINT_TAG 5649597D11BD879867844EF9C6FFCE2372ACD9EFEF5B1DE238E7173C02B4E96D
package com.tiptech.tipqadatamodel.domain;


public class RskTaskPlanTmplt extends DomainBase {
    private long rskTypeTaskPlanTmpltPk;
    private String rskType;
    private String templateName;
    private String businessUnit;

    public long getRskTypeTaskPlanTmpltPk() {
        return rskTypeTaskPlanTmpltPk;
    }

    public void setRskTypeTaskPlanTmpltPk(long rskTypeTaskPlanTmpltPk) {
        this.rskTypeTaskPlanTmpltPk = rskTypeTaskPlanTmpltPk;
    }

    public String getRskType() {
        return rskType;
    }

    public void setRskType(String rskType) {
        this.rskType = rskType;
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