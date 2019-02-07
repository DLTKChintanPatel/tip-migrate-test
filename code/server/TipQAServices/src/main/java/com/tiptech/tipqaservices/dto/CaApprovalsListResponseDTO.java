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
