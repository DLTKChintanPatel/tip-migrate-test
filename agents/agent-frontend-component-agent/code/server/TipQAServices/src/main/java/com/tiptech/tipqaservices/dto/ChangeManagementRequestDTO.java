// LINT_TAG CB13AA4A34E8075103599B3411C516947E315587474FE65BC336700CC1856419
package com.tiptech.tipqaservices.dto;


import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ChangeManagementRequestDTO extends BaseRequestDTO {

    private long cmsn;

    public long getCmsn() {
        return cmsn;
    }

    public void setCmsn(long cmsn) {
        this.cmsn = cmsn;
    }
}
