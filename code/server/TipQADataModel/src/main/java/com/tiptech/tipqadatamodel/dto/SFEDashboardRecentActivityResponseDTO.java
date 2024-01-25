package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class SFEDashboardRecentActivityResponseDTO extends  BaseDTO {

     private List<SFEDashboardRecentActivityDataDTO> sfeRecentActivityDataList;

    public List<SFEDashboardRecentActivityDataDTO> getSfeRecentActivityDataList() {
        return sfeRecentActivityDataList;
    }

    public void setSfeRecentActivityDataList(List<SFEDashboardRecentActivityDataDTO> sfeRecentActivityDataList) {
        this.sfeRecentActivityDataList = sfeRecentActivityDataList;
    }
}
