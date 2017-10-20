/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author pkk
 */
public class SubtierSupplierListResponseDTO extends BaseDTO {
    
    private List<SubtierSupplierListItemDTO> subtiers = null;
    
    public SubtierSupplierListResponseDTO() {};
    
    public SubtierSupplierListResponseDTO(List<SubtierSupplierListItemDTO> list){
        this.subtiers = list;
    }

    public List<SubtierSupplierListItemDTO> getSubtiers() {
        return subtiers;
    }

    public void setSubtiers(List<SubtierSupplierListItemDTO> subtiers) {
        this.subtiers = subtiers;
    }
    
}
