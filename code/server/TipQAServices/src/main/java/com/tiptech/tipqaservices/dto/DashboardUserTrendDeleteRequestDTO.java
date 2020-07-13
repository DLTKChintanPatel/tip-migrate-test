// LINT_TAG 38294FCA2B94D1E9CB140CFF08BF6125DCAD91973E997C79A699900F4EAEB1FE
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;

public class DashboardUserTrendDeleteRequestDTO extends RequestDTO {
    private String loginId;
    private long gDashboardUserWebPk;
    private Long length;
    private Long displayOrder;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public long getgDashboardUserWebPk() {
        return gDashboardUserWebPk;
    }

    public void setgDashboardUserWebPk(long gDashboardUserWebPk) {
        this.gDashboardUserWebPk = gDashboardUserWebPk;
    }

    public Long getLength() {
        return length;
    }

    public void setLength(Long length) {
        this.length = length;
    }

    public Long getDisplayOrder() {
        return displayOrder;
    }

    public void setDisplayOrder(Long displayOrder) {
        this.displayOrder = displayOrder;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringHelper.isNullorEmpty(this.loginId) || this.gDashboardUserWebPk == 0) {
            message = addMessage(message, "\n Invalid request.\n");
        }
        return message;
    }
}
