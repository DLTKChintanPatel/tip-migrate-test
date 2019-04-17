// LINT_TAG 40874506E39B4725ACCE98254463D3FD7F7D8CDA38D53B7417A8EBFDA0905D4C
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GdProgramToLogin;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class DeleteGdProgramToLoginRequestDTO extends BaseRequestDTO {
    private GdProgramToLogin gdProgramToLogin;

    public void setGdProgramToLogin(GdProgramToLogin gdProgramToLogin) {
        this.gdProgramToLogin = gdProgramToLogin;
    }

    public GdProgramToLogin getGdProgramToLogin() {
        return gdProgramToLogin;
    }
}
