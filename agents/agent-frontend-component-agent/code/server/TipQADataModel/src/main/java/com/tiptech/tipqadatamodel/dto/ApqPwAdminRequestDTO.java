// LINT_TAG B7F69A9156880E29D9A35125EEE6DD2CEE71D49D656DE07F1633C7DBC2E208B9
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ApqPwadmin;

public class ApqPwAdminRequestDTO extends BaseRequestDTO {
    private ApqPwadmin apqPwadmin;

    public ApqPwadmin getApqPwadmin() {
        return apqPwadmin;
    }

    public void setApqPwadmin(ApqPwadmin apqPwadmin) {
        this.apqPwadmin = apqPwadmin;
    }
}
