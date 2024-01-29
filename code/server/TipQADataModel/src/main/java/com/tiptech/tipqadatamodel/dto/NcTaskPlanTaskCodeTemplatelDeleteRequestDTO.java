
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class NcTaskPlanTaskCodeTemplatelDeleteRequestDTO extends BaseRequestDTO{
    private long ncTaskPlanTemplateLowPk;
    private long templateUlsn;

    public long getNcTaskPlanTemplateLowPk() {
        return ncTaskPlanTemplateLowPk;
    }

    public void setNcTaskPlanTemplateLowPk(long ncTaskPlanTemplateLowPk) {
        this.ncTaskPlanTemplateLowPk = ncTaskPlanTemplateLowPk;
    }

    public long getTemplateUlsn() {
        return templateUlsn;
    }

    public void setTemplateUlsn(long templateUlsn) {
        this.templateUlsn = templateUlsn;
    }
    
}
