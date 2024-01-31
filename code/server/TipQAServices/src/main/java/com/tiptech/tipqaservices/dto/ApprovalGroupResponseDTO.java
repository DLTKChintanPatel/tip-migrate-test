// LINT_TAG F92E5925529EF58B0EF2259BDB022C7C5079A1FAEEC02E2F02F4BA20E910CF9B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class ApprovalGroupResponseDTO extends BaseDTO{
    private List<GApprGroupsToLoginRel> loginIdList;
    private String approvalGroup;

    public List<GApprGroupsToLoginRel> getLoginIdList() {
        return loginIdList;
    }

    public void setLoginIdList(List<GApprGroupsToLoginRel> loginIdList) {
        this.loginIdList = loginIdList;
    }

    public String getApprovalGroup() {
        return approvalGroup;
    }

    public void setApprovalGroup(String approvalGroup) {
        this.approvalGroup = approvalGroup;
    }

    @Override
    public String toString() {
        return "ApprovalGroupResponseDTO{" + "loginIdList=" + loginIdList + ", approvalGroup=" + approvalGroup + '}';
    }
    
}
