// LINT_TAG 4BCF6F6FB8BE9C24B0B66A693F3677EAC5D485846B6F276480B3AB3BEEC9C214

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class FmeSubscriptionListRequestDTO extends BaseRequestDTO{
    private Long fmesn;

    public Long getFmesn() {
        return fmesn;
    }

    public void setFmesn(Long fmesn) {
        this.fmesn = fmesn;
    }
}
