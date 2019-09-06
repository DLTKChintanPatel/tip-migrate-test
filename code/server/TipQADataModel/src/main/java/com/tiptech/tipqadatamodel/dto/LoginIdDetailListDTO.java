// LINT_TAG 191B63EF9D0EBFED3348729C2CE3D19CB37B7E76CE34A957C4449F2C1AA7616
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
