// LINT_TAG 9D01884E18A0924CFAEAE5CB89CF388FE863862DA36DB695BA926FC1373860A4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;
/**
 *
 * @author jmc
 */
public class PartStatusListResponseDTO extends BaseDTO {
 
    private List<PartStatusResponseDTO> partStatusResponseDTO;
    private String businessUnit;

    public PartStatusListResponseDTO() {
    }

    public List<PartStatusResponseDTO> getPartStatusResponseDTO() {
        return partStatusResponseDTO;
    }

    public void setPartStatusResponseDTO(List<PartStatusResponseDTO> partStatusResponseDTO) {
        this.partStatusResponseDTO = partStatusResponseDTO;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    
}
