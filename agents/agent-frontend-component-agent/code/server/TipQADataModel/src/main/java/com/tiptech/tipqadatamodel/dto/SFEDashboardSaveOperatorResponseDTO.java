package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class SFEDashboardSaveOperatorResponseDTO extends  BaseDTO {

    private List<SFEDashboardSaveOperatorDataDTO> sfeOperatorDataList;

    public List<SFEDashboardSaveOperatorDataDTO> getSfeOperatorDataList() {
        return sfeOperatorDataList;
    }

    public void setSfeOperatorDataList(List<SFEDashboardSaveOperatorDataDTO> sfeOperatorDataList) {
        this.sfeOperatorDataList = sfeOperatorDataList;
    }
}
