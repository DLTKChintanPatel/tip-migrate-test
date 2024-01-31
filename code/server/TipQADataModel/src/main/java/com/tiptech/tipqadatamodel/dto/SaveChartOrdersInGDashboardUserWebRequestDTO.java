// LINT_TAG 703CE6CEB454C573563C0B1BBB2B28F59E1D9C5BAF85C94BA81E6EFD9AF9526B
package com.tiptech.tipqadatamodel.dto;

import java.util.Map;

public class SaveChartOrdersInGDashboardUserWebRequestDTO extends BaseRequestDTO {
    private String loginId;
    private Map<Long, Long> chartIdsToOrders;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public Map<Long, Long> getChartIdsToOrders() {
        return chartIdsToOrders;
    }

    public void setChartIdsToOrders(Map<Long, Long> chartIdsToOrders) {
        this.chartIdsToOrders = chartIdsToOrders;
    }


}
