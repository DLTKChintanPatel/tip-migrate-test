// LINT_TAG CB98018704E061C634DB1B430C98EB550A83F689826683DF20D3DB1E5B9824D4
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AcIds;
import java.util.List;

/**
 * Created by badiul on 9/11/2018.
 */
public class LoginIdQueryResponseDTO extends BaseDTO {
    private List<AcIds> loginIdList;

    public List<AcIds> getLoginIdList() {
        return loginIdList;
    }

    public void setLoginIdList(List<AcIds> loginIdList) {
        this.loginIdList = loginIdList;
    }
}
