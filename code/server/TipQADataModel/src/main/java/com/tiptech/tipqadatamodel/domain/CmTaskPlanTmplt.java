// LINT_TAG C416BC39BBE6D654262ABCF95E2FD4A36A6CBE127C4842DE13512A87CDD0AD39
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