// LINT_TAG E3C25E4179C68F0C4EB0F1FD5DC5F4F35863B244F6460D169ACECC7AC4026B05
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.FmeAppr;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class FmeApprovalsListResponseDTO extends BaseDTO {
    private List<FmeAppr> fmeApprList;

    public List<FmeAppr> getFmeApprList() {
        return fmeApprList;
    }

    public void setFmeApprList(List<FmeAppr> fmeApprList) {
        this.fmeApprList = fmeApprList;
    }
}
