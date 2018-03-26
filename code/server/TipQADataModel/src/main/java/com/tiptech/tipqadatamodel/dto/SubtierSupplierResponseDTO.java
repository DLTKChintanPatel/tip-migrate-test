/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.math.BigDecimal;
import java.util.List;
import static java.util.Objects.isNull;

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
