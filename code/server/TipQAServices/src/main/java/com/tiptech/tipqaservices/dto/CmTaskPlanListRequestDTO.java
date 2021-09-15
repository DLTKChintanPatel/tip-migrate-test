// LINT_TAG 295C684F7B24E175F74CE33163AA4397BCD5A01515E1A00F47A32AAB2BF7F749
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
