// LINT_TAG 3C1D8174D39E6AE0C897C2A80A26EAB6916F689F51A0054E7638D03671A9E515
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class ApqTypeTaskPlanTempRelDTO extends BaseDTO {
    private long apqTypeTaskPlanTemplatePk;
    private String apqType;
    private String templateName;
    private String templateDesc;
    private String businessUnit;

    public ApqTypeTaskPlanTempRelDTO() {

    }

    public ApqTypeTaskPlanTempRelDTO(Object[] element) {
        int i = 0;
        this.apqType = (String) element[i++];
        this.templateName = (String) element[i++];
        this.templateDesc = (String) element[i++];
        this.businessUnit = (String) element[i++];
        this.apqTypeTaskPlanTemplatePk = (element[i] != null) ? ((BigDecimal) element[i]).longValue() : 0;
    }

    public long getApqTypeTaskPlanTemplatePk() {
        return apqTypeTaskPlanTemplatePk;
    }

    public void setApqTypeTaskPlanTemplatePk(long apqTypeTaskPlanTemplatePk) {
        this.apqTypeTaskPlanTemplatePk = apqTypeTaskPlanTemplatePk;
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
