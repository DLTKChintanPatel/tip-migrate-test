package com.tiptech.tipqaservices.dto;

import java.util.List;

public class ValidateLowerLevelRequestDTO extends UserLoginResponseDTO {
    private List<LowerConfigurationDTO> lowerConfigurationList;    

    public List<LowerConfigurationDTO> getLowerConfigurationList() {
        return lowerConfigurationList;
    }

    public void setLowerConfigurationList(List<LowerConfigurationDTO> lowerConfigurationList) {
        this.lowerConfigurationList = lowerConfigurationList;
    }
}
