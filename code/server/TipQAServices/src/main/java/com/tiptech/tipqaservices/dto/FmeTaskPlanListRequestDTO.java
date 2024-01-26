// LINT_TAG AF29667519C97ADF552473F623AFE3816BC7722C5FF9DA424074763D5916F9CB
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class FmeTaskPlanListRequestDTO extends BaseRequestDTO {
    private long fmesn;

    public long getFmesn() {
        return fmesn;
    }

    public void setFmesn(long fmesn) {
        this.fmesn = fmesn;
    }
}
