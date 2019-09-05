// LINT_TAG FE39FDC5A70C46BBFF64EC857DA5A9CA12E725195C5CF27F514E7785C3E6E6A8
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
