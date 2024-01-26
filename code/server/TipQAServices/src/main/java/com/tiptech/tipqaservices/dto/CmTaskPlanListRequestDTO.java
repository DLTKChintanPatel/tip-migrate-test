// LINT_TAG 796B3EB0085243ECA2ACD690E83D0123E89A6F927E2F3F77FFD2F454E8D2710E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class CmTaskPlanListRequestDTO extends BaseRequestDTO {
    private long cmsn;

    public long getCmsn() {
        return cmsn;
    }

    public void setCmsn(long cmsn) {
        this.cmsn = cmsn;
    }
}
