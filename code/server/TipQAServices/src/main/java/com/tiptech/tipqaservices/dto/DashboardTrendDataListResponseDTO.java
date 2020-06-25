// LINT_TAG 3F0DED1A61848F11DE03ABEC2E272D19561FBF645F44BE11FC9EB7BE8E3A65A9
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
