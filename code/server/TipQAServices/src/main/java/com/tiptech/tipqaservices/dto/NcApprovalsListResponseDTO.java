// LINT_TAG 8B51BEE3A566C31337A1982CD06F15743ABCD5A8F69FF2A6A87545BB55AA4138
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcAppr;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class NcApprovalsListResponseDTO extends BaseDTO{
    
    private List<NcAppr> ApprovalsResponseDTO;

    public List<NcAppr> getApprovalsResponseDTO() {
        return ApprovalsResponseDTO;
    }

    public void setApprovalsResponseDTO(List<NcAppr> ApprovalsResponseDTO) {
        this.ApprovalsResponseDTO = ApprovalsResponseDTO;
    }

    @Override
    public String toString() {
        return "NcApprovalsListResponseDTO{" + "ApprovalsResponseDTO=" + ApprovalsResponseDTO + '}';
    }

}
