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
public class SupplierDefaultResponseDTO extends BaseDTO {
    private List<String> vnumbers;
    
    public SupplierDefaultResponseDTO() {}
    
    public SupplierDefaultResponseDTO(List<String> vnumbers) {
        this.vnumbers = vnumbers;
    }

    public List<String> getVnumbers() {
        return vnumbers;
    }

    public void setVnumbers(List<String> vnumbers) {
        this.vnumbers = vnumbers;
    }
    
    
}
