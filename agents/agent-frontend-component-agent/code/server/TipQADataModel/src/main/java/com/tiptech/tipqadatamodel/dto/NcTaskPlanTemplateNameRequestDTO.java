
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class NcTaskPlanTemplateNameRequestDTO extends BaseRequestDTO{
    private long templateUlsn;

    public long getTemplateUlsn() {
        return templateUlsn;
    }

    public void setTemplateUlsn(long templateUlsn) {
        this.templateUlsn = templateUlsn;
    }

}
