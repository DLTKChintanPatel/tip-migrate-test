// LINT_TAG 5FD05BB79C4888784FC48477AEBEBC8B3C362C251B43E16FA585F930394BA384
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChAppr;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class ChApprovalsListResponseDTO extends BaseDTO {

    private List<ChAppr> approvalsResponseDTO;

    public List<ChAppr> getApprovalsResponseDTO() {
        return approvalsResponseDTO;
    }

    public void setApprovalsResponseDTO(List<ChAppr> approvalsResponseDTO) {
        this.approvalsResponseDTO = approvalsResponseDTO;
    }
    
}
