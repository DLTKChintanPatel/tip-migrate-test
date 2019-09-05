// LINT_TAG D8DC93B64D77820D3D1EE58B6ACE9A4E115559C76928000C71C94D9E5634C542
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
