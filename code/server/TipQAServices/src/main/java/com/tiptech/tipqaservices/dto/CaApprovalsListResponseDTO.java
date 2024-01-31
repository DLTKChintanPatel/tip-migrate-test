// LINT_TAG B834C4867577C4C1094E7C4A27BC29A1D73723C0C72A28BCBE1426500E9D340A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CaAppr;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class CaApprovalsListResponseDTO  extends BaseDTO {
    
    private List<CaAppr> ApprovalsResponseDTO;

    public List<CaAppr> getApprovalsResponseDTO() {
        return ApprovalsResponseDTO;
    }

    public void setApprovalsResponseDTO(List<CaAppr> ApprovalsResponseDTO) {
        this.ApprovalsResponseDTO = ApprovalsResponseDTO;
    }

    @Override
    public String toString() {
        return "CaApprovalsListResponseDTO{" + "ApprovalsResponseDTO=" + ApprovalsResponseDTO + '}';
    }
    
}
