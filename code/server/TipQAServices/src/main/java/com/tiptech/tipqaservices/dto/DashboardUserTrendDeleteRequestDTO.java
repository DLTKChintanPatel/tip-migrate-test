// LINT_TAG 2F225D3AF459C70316D31D702E37A3D8C10A31FE014761D8FDE315E38D5C953
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;

public class DashboardUserTrendDeleteRequestDTO extends RequestDTO {
    private String loginId;
    private long gDashboardUserWebPk;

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

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringHelper.isNullorEmpty(this.loginId) || this.gDashboardUserWebPk == 0) {
            message = addMessage(message, "\n Invalid request.\n");
        }
        return message;
    }
}
