// LINT_TAG 9EAA99BE5C705653DCBA179C5BD831B766CBBA372A34B7ACC5E4813D4B5EBD54
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;


/**
 *
 * @author rs
 */
public class SubtierSupplierResponseDTO extends BaseDTO {
    
    List<String> subtierSuppliers;
    
    public SubtierSupplierResponseDTO() {};
   
    public List<String> getSubtierSuppliers() {
        return subtierSuppliers;
    }
    
    public void setSubtierSuppliers(List<String> subtierSuppliers) {
        this.subtierSuppliers = subtierSuppliers;
    }
}
