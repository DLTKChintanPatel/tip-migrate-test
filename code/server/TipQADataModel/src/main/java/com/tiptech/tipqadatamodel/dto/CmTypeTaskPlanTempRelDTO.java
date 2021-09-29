// LINT_TAG 41E627DA2B4CA28E43776739F010B06F0415215EE181E2A4C114A0953EA03F40
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class CmTypeTaskPlanTempRelDTO extends BaseDTO {
    private long cmTypeTaskPlanTmpltPk;
    private String cmType;
    private String templateName;
    private String templateDesc;
    private String businessUnit;

    public CmTypeTaskPlanTempRelDTO() {

    }

    public CmTypeTaskPlanTempRelDTO(Object[] element) {
        int i = 0;
        this.cmType = (String) element[i++];
        this.templateName = (String) element[i++];
        this.templateDesc = (String) element[i++];
        this.businessUnit = (String) element[i++];
        this.cmTypeTaskPlanTmpltPk = (element[i] != null) ? ((BigDecimal) element[i]).longValue() : 0;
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
}
