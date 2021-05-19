package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class SFEDashboardUnassignedOperationsResponseDTO extends  BaseDTO {

    private List<SFEDashboardUnassignedOperationsDataDTO> sfeUnassignedOperationsDataList;

    public List<SFEDashboardUnassignedOperationsDataDTO> getSfeUnassignedOperationsDataList() {
        return sfeUnassignedOperationsDataList;
    }

    public void setSfeUnassignedOperationsDataList(List<SFEDashboardUnassignedOperationsDataDTO> sfeUnassignedOperationsDataList) {
        this.sfeUnassignedOperationsDataList = sfeUnassignedOperationsDataList;
    }
}
