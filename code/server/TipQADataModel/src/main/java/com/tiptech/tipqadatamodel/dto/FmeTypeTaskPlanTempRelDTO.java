// LINT_TAG E944B515E4BCC699DFF220B6015692FDDF3C5DED92D4EB7CB9247A8977A982CA
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class FmeTypeTaskPlanTempRelDTO extends BaseDTO {
    private long fmeTypeTaskPlanTmpltPk;
    private String fmeType;
    private String templateName;
    private String templateDesc;
    private String businessUnit;

    public FmeTypeTaskPlanTempRelDTO() {

    }

    public FmeTypeTaskPlanTempRelDTO(Object[] element) {
        int i = 0;
        this.fmeType = (String) element[i++];
        this.templateName = (String) element[i++];
        this.templateDesc = (String) element[i++];
        this.businessUnit = (String) element[i++];
        this.fmeTypeTaskPlanTmpltPk = (element[i] != null) ? ((BigDecimal) element[i]).longValue() : 0;
    }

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

    public String getTemplateDesc() {
        return templateDesc;
    }

    public void setTemplateDesc(String templateDesc) {
        this.templateDesc = templateDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
