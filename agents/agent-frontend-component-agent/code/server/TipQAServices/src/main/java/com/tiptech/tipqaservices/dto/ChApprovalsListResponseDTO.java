// LINT_TAG 1AFC1DE8A9DF33F791388374C56A6A6EFC338380D79C8A3A5E3CC4F7E6E23DD2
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
