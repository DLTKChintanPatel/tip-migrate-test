// LINT_TAG EB7EF0716F811022245209F4E1A4B0A25D81EB0BDC2DE81478D933E373F1DFDD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GApprReject;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author rs
 */
public class ApprRejectUpdateResponseDTO extends BaseDTO{
    private GApprReject apprReject;

    public GApprReject getApprReject() {
        return apprReject;
    }

    public void setApprReject(GApprReject apprReject) {
        this.apprReject = apprReject;
    }
}
