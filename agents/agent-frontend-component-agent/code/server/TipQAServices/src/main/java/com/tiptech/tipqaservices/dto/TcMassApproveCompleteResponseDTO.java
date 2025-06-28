// LINT_TAG DFC0DFE8D640D359DDCB5AA58E4284FA9FA1B08FFB9E4FA43633E80E4E0429B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class TcMassApproveCompleteResponseDTO extends BaseDTO {
    List<TcApprovePassFailResponseDTO> tcApproveList;

    public List<TcApprovePassFailResponseDTO> getTcApproveList() {
        return tcApproveList;
    }

    public void setTcApproveList(List<TcApprovePassFailResponseDTO> tcApproveList) {
        this.tcApproveList = tcApproveList;
    }
}
