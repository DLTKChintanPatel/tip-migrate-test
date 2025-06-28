package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class SFEDashboardNcActivityResponseDTO extends  BaseDTO {

     private List<SFEDashboardNcActivityDataDTO> sfeNcActivityDataList;

    public List<SFEDashboardNcActivityDataDTO> getSfeNcActivityDataList() {
        return sfeNcActivityDataList;
    }

    public void setSfeNcActivityDataList(List<SFEDashboardNcActivityDataDTO> sfeNcActivityDataList) {
        this.sfeNcActivityDataList = sfeNcActivityDataList;
    }
}
