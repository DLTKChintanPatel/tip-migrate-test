// LINT_TAG 6E3DBF5481E5200A4CAF1A8DF0CBF23CFA228FDC286139ED92A16E1FAC00FB16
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
