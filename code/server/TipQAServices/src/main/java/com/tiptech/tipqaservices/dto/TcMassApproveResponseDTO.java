// LINT_TAG E6E2E28E3E82CC5BB3F144C63B8270F31B987EAF9849EF9020FEF86B1C821FE2
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class TcMassApproveResponseDTO extends BaseDTO {
    List<TcApprovePassFailResponseDTO> tcApproveList;

    public List<TcApprovePassFailResponseDTO> getTcApproveList() {
        return tcApproveList;
    }

    public void setTcApproveList(List<TcApprovePassFailResponseDTO> tcApproveList) {
        this.tcApproveList = tcApproveList;
    }
}
