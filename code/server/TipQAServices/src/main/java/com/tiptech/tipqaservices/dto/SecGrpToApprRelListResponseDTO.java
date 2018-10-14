// LINT_TAG E3C68CC0E8DCE81785A693C45CA6FD07EBAC4BE3352A75E2F56E8CD4377B61
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GSecToApprGrp;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class SecGrpToApprRelListResponseDTO extends BaseDTO {
    
    private List<GSecToApprGrp> securityGrpToApprRelList;

    public List<GSecToApprGrp> getSecurityGrpToApprRelList() {
        return securityGrpToApprRelList;
    }

    public void setSecurityGrpToApprRelList(List<GSecToApprGrp> securityGrpToApprRelList) {
        this.securityGrpToApprRelList = securityGrpToApprRelList;
    }    

}
