// LINT_TAG E86255B0EF7EBA220A41EFA3F8DB6DE89E66F6FF468D170310ADFBC99DF9E3A9
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.DmAppr;

import java.util.List;

/**
 *
 * @author Anand
 */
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
