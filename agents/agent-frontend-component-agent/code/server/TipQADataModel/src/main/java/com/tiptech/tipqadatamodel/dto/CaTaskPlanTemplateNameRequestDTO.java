// LINT_TAG 80B830D29DFD82EF3B9BABDFEC3973B1FB485F1AAFCA8C323CE0CA9CF64DB78F

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class CaTaskPlanTemplateNameRequestDTO extends BaseRequestDTO{
    private long templateUlsn;

    public long getTemplateUlsn() {
        return templateUlsn;
    }

    public void setTemplateUlsn(long templateUlsn) {
        this.templateUlsn = templateUlsn;
    }

}
