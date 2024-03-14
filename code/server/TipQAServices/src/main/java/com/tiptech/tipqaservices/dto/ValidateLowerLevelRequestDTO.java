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

    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getLowerConfigurationList() == null) {
            String message = "Validate Lower Level request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nLower Configuration List : " + getLowerConfigurationList();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
