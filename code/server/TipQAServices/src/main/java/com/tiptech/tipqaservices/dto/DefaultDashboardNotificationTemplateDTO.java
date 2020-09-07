// LINT_TAG E7A806E1876798F0EF8F944F4D08011DC20815D68BE42D20E0345A6CE6C5235B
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
