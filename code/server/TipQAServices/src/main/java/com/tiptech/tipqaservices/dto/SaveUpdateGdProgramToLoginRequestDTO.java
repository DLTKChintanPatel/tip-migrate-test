// LINT_TAG EA18EA18AF80B8C67E2A2BE281259009EB1911392D1E63C79A4595E392694F99
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GdProgramToLogin;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class SaveUpdateGdProgramToLoginRequestDTO extends BaseRequestDTO{
    private GdProgramToLogin gdProgramToLogin;

    public GdProgramToLogin getGdProgramToLogin() {
        return gdProgramToLogin;
    }

    public void setGdProgramToLogin(GdProgramToLogin gdProgramToLogin) {
        this.gdProgramToLogin = gdProgramToLogin;
    }
}
