// LINT_TAG B7B7C5DD883018322A17730557577D65EDE14CBD7B9AC82926BE700A9A92C927
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GApprReject;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

/**
 *
 * @author rs
 */
public class ApprRejectListResponseDTO extends BaseDTO{
    private List<GApprReject> apprRejectList;

    public List<GApprReject> getApprRejectList() {
        return apprRejectList;
    }

    public void setApprRejectList(List<GApprReject> apprRejectList) {
        this.apprRejectList = apprRejectList;
    }
}
