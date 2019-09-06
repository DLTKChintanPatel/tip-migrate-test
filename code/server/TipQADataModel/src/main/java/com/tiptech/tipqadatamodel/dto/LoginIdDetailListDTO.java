// LINT_TAG F9EBAFC5E970B6C0FCF7E16800895FAA81C98EB2BB082E0EC26413AAFA7E1BC0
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
