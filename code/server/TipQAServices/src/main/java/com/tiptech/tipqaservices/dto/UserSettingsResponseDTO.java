package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Anand
 */
public class UserSettingsResponseDTO extends BaseDTO {
    private String LData;

    public String getLData() {
        return LData;
    }

    public void setLData(String LData) {
        this.LData = LData;
        
    }

    @Override
    public String toString() {
        return "UserSettingsResponseDTO{" + "LData=" + LData + '}';
    }
    
    
}
