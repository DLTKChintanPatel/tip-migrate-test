/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.SupplierListResultDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class SupplierListResponseDTO {
    
    List<SupplierListResultDTO> supplierListResponseDTO;

    public List<SupplierListResultDTO> getSupplierListResponseDTO() {
        return supplierListResponseDTO;
    }

    public void setSupplierListResponseDTO(List<SupplierListResultDTO> supplierListResponseDTO) {
        this.supplierListResponseDTO = supplierListResponseDTO;
    }
    
}
