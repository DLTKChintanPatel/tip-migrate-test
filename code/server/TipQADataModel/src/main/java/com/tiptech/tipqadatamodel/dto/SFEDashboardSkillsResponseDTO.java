package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class SFEDashboardSkillsResponseDTO extends  BaseDTO {

     private List<SFEDashboardSkillsDataDTO> sfeSkillsDataList;

    public List<SFEDashboardSkillsDataDTO> getSfeSkillsDataList() {
        return sfeSkillsDataList;
    }

    public void setSfeSkillsDataList(List<SFEDashboardSkillsDataDTO> sfeSkillsDataList) {
        this.sfeSkillsDataList = sfeSkillsDataList;
    }
}
