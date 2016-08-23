package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author rjw  12/2/15 : Created for Portal System use
 */
public class UserChangePasswordResponseDTO extends BaseDTO {
    private boolean isSuccess;

    public UserChangePasswordResponseDTO() {
        setIsSuccess(false);
    }    
    
    public boolean isIsSuccess() {
        return isSuccess;
    }

    public void setIsSuccess(boolean isSuccess) {
        this.isSuccess = isSuccess;
    }

}
