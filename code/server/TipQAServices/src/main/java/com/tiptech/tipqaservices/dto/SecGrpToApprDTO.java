// LINT_TAG 8271FED6D7741D0939EDD14ED35A2A8241E3B6F6029BD409D0D0AD89DA95278A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GSecToApprGrp;

public class SecGrpToApprDTO extends GSecToApprGrp {
    
    private String approvalGroupDesc;

    public String getApprovalGroupDesc() {
        return approvalGroupDesc;
    }

    public void setApprovalGroupDesc(String approvalGroupDesc) {
        this.approvalGroupDesc = approvalGroupDesc;
    }
    
}
