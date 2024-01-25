package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class SFEDashboardOperatorResponseDTO extends  BaseDTO {

     private List<SFEDashboardOperatorDataDTO> sfeOperatorDataList;

    public List<SFEDashboardOperatorDataDTO> getSfeOperatorDataList() {
        return sfeOperatorDataList;
    }

    public void setSfeOperatorDataList(List<SFEDashboardOperatorDataDTO> sfeOperatorDataList) {
        this.sfeOperatorDataList = sfeOperatorDataList;
    }
}
