// LINT_TAG 4261D0C1058683F7932E752732E4504B3D88D5C90C0BA8A59681D918B704BC35
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ProcessCapabilityDTO;
import java.util.List;


public class ProcessCapabilityUpdateResponseDTO extends BaseDTO{
    
    private boolean success;
    private List<ProcessCapabilityDTO> supplierProcessCapabilities;

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public List<ProcessCapabilityDTO> getSupplierProcessCapabilities() {
        return supplierProcessCapabilities;
    }

    public void setSupplierProcessCapabilities(List<ProcessCapabilityDTO> supplierProcessCapabilities) {
        this.supplierProcessCapabilities = supplierProcessCapabilities;
    }

    @Override
    public String toString() {
        return "ProcessCapabilityUpdateResponseDTO{" + "success=" + success + ", supplierProcessCapabilities=" + supplierProcessCapabilities + '}';
    }
    
    
}
