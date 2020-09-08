// LINT_TAG AE9FDE0FBD9001EF7527ED97E08775116504FCCB3058FA1A55606BE73179ABDD
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class DashboardUserTrendInsertRequestDTO extends BaseRequestDTO {
    private String loginid;
    private Long displayOrder;
    private Long itemId;
    private String emailOnAlertHigh;
    private String emailOnAlertLow;
    private String emailSent;

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public Long getDisplayOrder() {
        return displayOrder;
    }

    public void setDisplayOrder(Long displayOrder) {
        this.displayOrder = displayOrder;
    }

    public Long getItemId() {
        return itemId;
    }

    public void setItemId(Long itemId) {
        this.itemId = itemId;
    }

    public String getEmailOnAlertHigh() {
        return emailOnAlertHigh;
    }

    public void setEmailOnAlertHigh(String emailOnAlertHigh) {
        this.emailOnAlertHigh = emailOnAlertHigh;
    }

    public String getEmailOnAlertLow() {
        return emailOnAlertLow;
    }

    public void setEmailOnAlertLow(String emailOnAlertLow) {
        this.emailOnAlertLow = emailOnAlertLow;
    }

    public String getEmailSent() {
        return emailSent;
    }

    public void setEmailSent(String emailSent) {
        this.emailSent = emailSent;
    }
}
