// LINT_TAG 179CC99C5F2DC54CBC25FD53FFDDCAB8F102802B7D8DDCC094A0F6A4A043C6CE
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class DashboardUserTrendDeleteRequestDTO extends BaseRequestDTO {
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
}
