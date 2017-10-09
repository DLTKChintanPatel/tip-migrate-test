/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 * author: mwi
 */

public class PartStatusMassUpdateResponseDTO extends BaseDTO {
    
    private String message;
    private List<PartStatusSaveResponseDTO> partStatusSaveResponseDTOList;

    public PartStatusMassUpdateResponseDTO() {
    }

    public List<PartStatusSaveResponseDTO> getPartStatusSaveResponseDTOList() {
        return partStatusSaveResponseDTOList;
    }

    public void setPartStatusSaveResponseDTOList(List<PartStatusSaveResponseDTO> partStatusSaveResponseDTOList) {
        this.partStatusSaveResponseDTOList = partStatusSaveResponseDTOList;
    }

    
}