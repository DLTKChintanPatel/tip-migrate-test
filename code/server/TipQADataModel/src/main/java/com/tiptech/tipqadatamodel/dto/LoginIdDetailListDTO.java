// LINT_TAG 61304F27CC949072A77B9A4737C7AF633E5E93F0DF9352F9C8514187ACAE2F17
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class LoginIdDetailListDTO extends BaseRequestDTO{
    private List <String> loginids;

    public List<String> getLoginids() {
        return loginids;
    }

    public void setLoginids(List<String> loginids) {
        this.loginids = loginids;
    }
}
