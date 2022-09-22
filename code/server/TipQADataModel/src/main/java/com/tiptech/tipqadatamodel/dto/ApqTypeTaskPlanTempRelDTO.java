// LINT_TAG E7C917EF30F4641780005FF3AB06CE1BD356EAB08594A27594659256F9FBE074
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class ApqTypeTaskPlanTempRelDTO extends BaseDTO {
    private long apqTypeTaskPlanTmpltPk;
    private String apqType;
    private String templateName;
    private String templateDesc;
    private String businessUnit;
    private String origBusinessUnit;

    public ApqTypeTaskPlanTempRelDTO() {

    }

    public ApqTypeTaskPlanTempRelDTO(Object[] element) {
        int i = 0;
        this.apqType = (String) element[i++];
        this.templateName = (String) element[i++];
        this.templateDesc = (String) element[i++];
        this.businessUnit = (String) element[i++];
        this.apqTypeTaskPlanTmpltPk = (element[i] != null) ? ((BigDecimal) element[i]).longValue() : 0;
        i++;
        this.origBusinessUnit = (String) element[i];
    }

    public long getApqTypeTaskPlanTmpltPk() {
        return apqTypeTaskPlanTmpltPk;
    }

    public void setApqTypeTaskPlanTmpltPk(long apqTypeTaskPlanTmpltPk) {
        this.apqTypeTaskPlanTmpltPk = apqTypeTaskPlanTmpltPk;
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

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }
}
