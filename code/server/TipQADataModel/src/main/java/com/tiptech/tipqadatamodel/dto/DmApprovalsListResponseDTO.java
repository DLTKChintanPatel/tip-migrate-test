// LINT_TAG 66BEA7865C2FCDF6381C83071C724E734013E25DDDED6C54328C94EF1EFB0154
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.DmAppr;

import java.util.List;
public class DmApprovalsListResponseDTO extends BaseDTO{

    private List<DmAppr> ApprovalsResponseDTO;

    public List<DmAppr> getApprovalsResponseDTO() {
        return ApprovalsResponseDTO;
    }

    public void setApprovalsResponseDTO(List<DmAppr> ApprovalsResponseDTO) {
        this.ApprovalsResponseDTO = ApprovalsResponseDTO;
    }

    @Override
    public String toString() {
        return "NcApprovalsListResponseDTO{" + "ApprovalsResponseDTO=" + ApprovalsResponseDTO + '}';
    }
}
