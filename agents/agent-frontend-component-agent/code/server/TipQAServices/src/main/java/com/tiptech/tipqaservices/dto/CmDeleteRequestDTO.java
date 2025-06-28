// LINT_TAG 944B45770834DB2E8B20EE70821235663AF3875524895CFC6AB44C57357727B6
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class CmDeleteRequestDTO extends BaseRequestDTO {
    private long cmsn;

    public long getCmsn() {
        return cmsn;
    }

    public void setCmsn(long cmsn) {
        this.cmsn = cmsn;
    }

}
