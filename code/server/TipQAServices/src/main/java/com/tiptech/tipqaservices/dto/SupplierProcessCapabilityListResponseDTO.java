/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ProcessCapabilityDTO;
import java.util.List;


public class SupplierProcessCapabilityListResponseDTO extends BaseDTO{
    
    private List<ProcessCapabilityDTO> supplierProcessCapability;

    public List<ProcessCapabilityDTO> getSupplierProcessCapability() {
        return supplierProcessCapability;
    }

    public void setSupplierProcessCapability(List<ProcessCapabilityDTO> supplierProcessCapability) {
        this.supplierProcessCapability = supplierProcessCapability;
    }

    @Override
    public String toString() {
        return "SupplierProcessCapabilityListResponseDTO{" + "supplierProcessCapability=" + supplierProcessCapability + '}';
    }
    

}
