// LINT_TAG 7073139E7122734F166608010354A5FF3686231084E8520FEC22C1743BB8751A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.DashboardTrendDataDTO;

import java.util.List;

public class DashboardTrendDataListResponseDTO extends BaseDTO {
    private List<DashboardTrendDataDTO> trendDataList;

    public List<DashboardTrendDataDTO> getTrendDataList() {
        return trendDataList;
    }

    public void setTrendDataList(List<DashboardTrendDataDTO> trendDataList) {
        this.trendDataList = trendDataList;
    }
}
