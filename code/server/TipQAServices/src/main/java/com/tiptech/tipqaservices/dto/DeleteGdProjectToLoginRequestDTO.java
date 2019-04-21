// LINT_TAG 3A3721927F31B038B166CABC75C2A3772260C4118D52CF9C4E955AE8D5968D64

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GdProjectToLogin;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class DeleteGdProjectToLoginRequestDTO extends BaseRequestDTO{
    private GdProjectToLogin gdProjectToLogin;

    public GdProjectToLogin getGdProjectToLogin() {
        return gdProjectToLogin;
    }

    public void setGdProjectToLogin(GdProjectToLogin gdProjectToLogin) {
        this.gdProjectToLogin = gdProjectToLogin;
    }
    
}
