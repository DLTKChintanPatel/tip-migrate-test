// LINT_TAG 2A764650B07D1C8DB587420DA5E93BFB5D5409B981966CE4FC8FE7F3EA295EAD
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