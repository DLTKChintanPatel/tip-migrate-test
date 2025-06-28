// LINT_TAG 271E07055E9742B7E34AD694BEF6C9F04EA0DE6C862F3CA2E29DE7C9AD65FBCB
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GdProgramToLogin;
import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class SaveUpdateGdProgramToLoginResponseDTO extends BaseDTO{
    private GdProgramToLogin gdProgramToLogin;

    public void setGdProgramToLogin(GdProgramToLogin gdProgramToLogin) {
        this.gdProgramToLogin = gdProgramToLogin;
    }

    public GdProgramToLogin getGdProgramToLogin() {
        return gdProgramToLogin;
    }
}
