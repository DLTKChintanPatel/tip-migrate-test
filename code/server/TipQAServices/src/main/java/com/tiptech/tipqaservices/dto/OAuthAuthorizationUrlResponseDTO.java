// LINT_TAG 9A8B7C6D5E4F3A2B1C9D8E7F6A5B4C3D2E1F9A8B7C6D5E4F3A2B1C9D8E7F6A5B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class OAuthAuthorizationUrlResponseDTO extends BaseDTO {
    private String authorizationUrl;

    public String getAuthorizationUrl() {
        return authorizationUrl;
    }

    public void setAuthorizationUrl(String authorizationUrl) {
        this.authorizationUrl = authorizationUrl;
    }
}