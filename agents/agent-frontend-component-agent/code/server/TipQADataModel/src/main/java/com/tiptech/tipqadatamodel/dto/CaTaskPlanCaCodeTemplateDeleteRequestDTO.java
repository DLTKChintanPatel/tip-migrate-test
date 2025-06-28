// LINT_TAG 4D0FDC0046669BA6CEA4A9D48C9CE11862BBAB0239D49E643D04373D74DD7A8D

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class CaTaskPlanCaCodeTemplateDeleteRequestDTO extends BaseRequestDTO{
    private long caTaskPlanTemplateLowPk;
    private long templateUlsn;

    public long getCaTaskPlanTemplateLowPk() {
        return caTaskPlanTemplateLowPk;
    }

    public void setCaTaskPlanTemplateLowPk(long caTaskPlanTemplateLowPk) {
        this.caTaskPlanTemplateLowPk = caTaskPlanTemplateLowPk;
    }

    public long getTemplateUlsn() {
        return templateUlsn;
    }

    public void setTemplateUlsn(long templateUlsn) {
        this.templateUlsn = templateUlsn;
    }
    
}
