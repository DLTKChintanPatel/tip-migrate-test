// LINT_TAG F7E3A197312311E727A30F3FDCBD0D6963655BFDBBC7760E5A9C719084C863E0
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class SupervisedLoginIdRequestDTO extends BaseRequestDTO {
    private String loginId;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }
}
