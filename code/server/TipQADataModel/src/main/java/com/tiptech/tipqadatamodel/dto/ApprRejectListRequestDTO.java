// LINT_TAG 46E2A57BECC0334AE524C1A2080E722A49E37C82D77896D8846AEBBE49E794E0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GApprReject;

/**
 *
 * @author rs
 */
public class ApprRejectListRequestDTO extends BaseRequestDTO{
    private GApprReject apprRejectQuery;

    public GApprReject getApprRejectQuery() {
        return apprRejectQuery;
    }

    public void setApprRejectQuery(GApprReject apprRejectQuery) {
        this.apprRejectQuery = apprRejectQuery;
    }
}
