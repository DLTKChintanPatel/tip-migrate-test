// LINT_TAG 1BF0BA1720F362CEAE7E5CD96F8A04AEDCDDA996B2DFA52E7168EF92728E7492
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class CmTypeTaskPlanTempRelDTO extends BaseDTO {
    private long cmTypeTaskPlanTmpltPk;
    private String cmType;
    private String templateName;
    private String templateDesc;
    private String businessUnit;
    private String origBusinessUnit;

    public CmTypeTaskPlanTempRelDTO() {

    }

    public CmTypeTaskPlanTempRelDTO(Object[] element) {
        int i = 0;
        this.cmType = (String) element[i++];
        this.templateName = (String) element[i++];
        this.templateDesc = (String) element[i++];
        this.businessUnit = (String) element[i++];
        this.cmTypeTaskPlanTmpltPk = (element[i] != null) ? ((BigDecimal) element[i]).longValue() : 0;
        this.origBusinessUnit = (String) element[++i];
    }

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
