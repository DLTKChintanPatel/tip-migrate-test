// LINT_TAG F7F9B876B8CF5D07B2BE87DE3037FE1DC813585E1007E346CAAF02199C8DE3BF
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class CmActionHistoryListRequestDTO extends BaseRequestDTO {
    private long cmsn;

    public long getCmsn() {
        return cmsn;
    }

    public void setCmsn(long cmsn) {
        this.cmsn = cmsn;
    }
}
