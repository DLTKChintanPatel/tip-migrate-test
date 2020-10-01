// LINT_TAG 674C94E3EBE63219B13581B397D9158FEA2A375980FC3EA4DD70B35C674B26B2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GApprReject;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author rs
 */
public class ApprRejectUpdateRequestDTO extends BaseRequestDTO{
    private GApprReject apprReject;
    private Boolean isNew;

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
}
