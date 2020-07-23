// LINT_TAG 2D72676E6DA48FE7397BBD80F0EEA003619C8EABEFA086A0C5F76C5989307D13
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class DefaultDashboardNotificationTemplateDTO extends BaseDTO {
    private Long highAlertNotiTemplatePk;
    private Long lowAlertNotiTemplatePk;
    private String highAlertNotiTemplate;
    private String lowAlertNotiTemplate;

    public Long getHighAlertNotiTemplatePk() {
        return highAlertNotiTemplatePk;
    }

    public void setHighAlertNotiTemplatePk(Long highAlertNotiTemplatePk) {
        this.highAlertNotiTemplatePk = highAlertNotiTemplatePk;
    }

    public Long getLowAlertNotiTemplatePk() {
        return lowAlertNotiTemplatePk;
    }

    public void setLowAlertNotiTemplatePk(Long lowAlertNotiTemplatePk) {
        this.lowAlertNotiTemplatePk = lowAlertNotiTemplatePk;
    }

    public String getHighAlertNotiTemplate() {
        return highAlertNotiTemplate;
    }

    public void setHighAlertNotiTemplate(String highAlertNotiTemplate) {
        this.highAlertNotiTemplate = highAlertNotiTemplate;
    }

    public String getLowAlertNotiTemplate() {
        return lowAlertNotiTemplate;
    }

    public void setLowAlertNotiTemplate(String lowAlertNotiTemplate) {
        this.lowAlertNotiTemplate = lowAlertNotiTemplate;
    }
}
