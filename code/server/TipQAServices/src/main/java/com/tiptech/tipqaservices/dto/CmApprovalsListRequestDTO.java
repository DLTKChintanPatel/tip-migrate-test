// LINT_TAG 4AB021B13BB6BF297D6042C983F601E52EAE5F29191C38BB82DA8464A4CBB97E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class CmApprovalsListRequestDTO extends BaseRequestDTO {
    private Long cmsn;
    public Long getCmsn() {
        return cmsn;
    }

    public void setCmsn(Long cmsn) {
        this.cmsn = cmsn;
    }

}
