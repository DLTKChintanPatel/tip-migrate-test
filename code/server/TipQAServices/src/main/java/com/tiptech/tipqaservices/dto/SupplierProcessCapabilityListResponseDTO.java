/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SrPCodes;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class SupplierProcessCapabilityListResponseDTO extends BaseDTO{
    
    private List<SrPCodes> supplierProcessCapability;

    public List<SrPCodes> getSupplierProcessCapability() {
        return supplierProcessCapability;
    }

    public void setSupplierProcessCapability(List<SrPCodes> supplierProcessCapability) {
        this.supplierProcessCapability = supplierProcessCapability;
    }

}
