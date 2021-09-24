// LINT_TAG 82B398C5149069CBE92DD4BCA33C56AEB538B8F91CED07B7F522D5771D29EC70
package com.tiptech.tipqadatamodel.domain;


public class CmTaskPlanTmplt extends DomainBase {
    private long cmTypeTaskPlanTmpltPk;
    private String cmType;
    private String templateName;
    private String businessUnit;

    public long getCmTypeTaskPlanTmpltPk() {
        return cmTypeTaskPlanTmpltPk;
    }

    public void setCmTypeTaskPlanTmpltPk(long cmTypeTaskPlanTmpltPk) {
        this.cmTypeTaskPlanTmpltPk = cmTypeTaskPlanTmpltPk;
    }

    public String getCmType() {
        return cmType;
    }

    public void setCmType(String cmType) {
        this.cmType = cmType;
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