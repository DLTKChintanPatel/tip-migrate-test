
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class NcTaskPlanTemplateNameDeleteRequestDTO extends BaseRequestDTO{
    private long ncTaskPlanTemplateUppPk;
    private long templateUlsn;

    public long getNcTaskPlanTemplateUppPk() {
        return ncTaskPlanTemplateUppPk;
    }

    public void setNcTaskPlanTemplateUppPk(long ncTaskPlanTemplateUppPk) {
        this.ncTaskPlanTemplateUppPk = ncTaskPlanTemplateUppPk;
    }

    public long getTemplateUlsn() {
        return templateUlsn;
    }

    public void setTemplateUlsn(long templateUlsn) {
        this.templateUlsn = templateUlsn;
    }
    
}
