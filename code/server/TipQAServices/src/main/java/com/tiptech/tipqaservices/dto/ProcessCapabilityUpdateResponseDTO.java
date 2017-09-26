/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SrPCodes;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class ProcessCapabilityUpdateResponseDTO extends BaseDTO{
    
    private boolean success;
    private List<SrPCodes> supplierProcessCapabilities;

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public List<SrPCodes> getSupplierProcessCapabilities() {
        return supplierProcessCapabilities;
    }

    public void setSupplierProcessCapabilities(List<SrPCodes> supplierProcessCapabilities) {
        this.supplierProcessCapabilities = supplierProcessCapabilities;
    }
    
}
