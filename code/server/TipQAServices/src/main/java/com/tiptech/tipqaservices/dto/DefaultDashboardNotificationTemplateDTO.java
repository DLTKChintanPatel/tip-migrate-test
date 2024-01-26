// LINT_TAG C1574291F6C35349E607D8CA90AC8DB85B3A973F5221C9D69DEF132EFABE5F47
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
