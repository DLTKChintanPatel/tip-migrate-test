// LINT_TAG 501A92B2A7B996DBCA05992698AC3219D5AF902F36BA522BCCCD08CC4F96BBD

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class CaTaskPlanTemplateNameDeleteRequestDTO extends BaseRequestDTO{
    private long caTaskPlanTemplateUppPk;
    private long templateUlsn;

    public long getCaTaskPlanTemplateUppPk() {
        return caTaskPlanTemplateUppPk;
    }

    public void setCaTaskPlanTemplateUppPk(long caTaskPlanTemplateUppPk) {
        this.caTaskPlanTemplateUppPk = caTaskPlanTemplateUppPk;
    }

    public long getTemplateUlsn() {
        return templateUlsn;
    }

    public void setTemplateUlsn(long templateUlsn) {
        this.templateUlsn = templateUlsn;
    }
    
}
