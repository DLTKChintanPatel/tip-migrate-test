// LINT_TAG 7B6483536F3EDBA5EAA502AD8DA80B14180A2E4C151010066DC1E7EF6B3706BB
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class FmeActionHistoryListRequestDTO extends BaseRequestDTO {
    private long fmesn;

    public long getFmesn() {
        return fmesn;
    }

    public void setFmesn(long fmesn) {
        this.fmesn = fmesn;
    }
}
