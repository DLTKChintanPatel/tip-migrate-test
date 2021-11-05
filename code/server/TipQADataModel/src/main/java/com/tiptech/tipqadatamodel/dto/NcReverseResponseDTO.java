// LINT_TAG 62159ECC33185569937F64F6A6C497637A99047F89CB1781530289F9F47925EE
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;

import java.util.List;

public class NcReverseResponseDTO extends BaseDTO {
    private List<GApprGroupsToLoginRel> loginIdList;

    public NcReverseResponseDTO() {
    }

    public List<GApprGroupsToLoginRel> getLoginIdList() {
        return loginIdList;
    }

    public void setLoginIdList(List<GApprGroupsToLoginRel> loginIdList) {
        this.loginIdList = loginIdList;
    }
}
