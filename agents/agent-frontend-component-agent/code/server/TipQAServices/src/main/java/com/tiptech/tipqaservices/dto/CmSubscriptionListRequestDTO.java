// LINT_TAG 646FCFD6963CD86612877D2455DE5BE0ADDE4F17C2F8EFCBD9A3B21448900D4D

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class CmSubscriptionListRequestDTO extends BaseRequestDTO{
    private Long cmsn;

    public Long getCmsn() {
        return cmsn;
    }

    public void setCmsn(Long cmsn) {
        this.cmsn = cmsn;
    }
}
