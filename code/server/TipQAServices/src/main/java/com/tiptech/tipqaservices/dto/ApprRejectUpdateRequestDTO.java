// LINT_TAG C5BBDFF50E4FF526C03A2525F74A8F116F266A97DE9FA2F1B8D74FBA8EF620AB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.domain.GApprReject;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author rs
 */
public class ApprRejectUpdateRequestDTO extends BaseRequestDTO{
    private GApprReject apprReject;
    private Boolean isNew;
    @JsonProperty("isReactivating")
    private Boolean isReactivating;

    public GApprReject getApprReject() {
        return apprReject;
    }

    public void setApprReject(GApprReject apprReject) {
        this.apprReject = apprReject;
    }

    public Boolean getIsNew() {
        return isNew;
    }

    public void setIsNew(Boolean isNew) {
        this.isNew = isNew;
    }

    public Boolean getReactivating() {
        return isReactivating;
    }

    public void setReactivating(Boolean reactivating) {
        this.isReactivating = reactivating;
    }
}
