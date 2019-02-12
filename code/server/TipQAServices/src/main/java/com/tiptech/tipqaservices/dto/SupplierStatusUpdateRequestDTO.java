// LINT_TAG 4DBE815887565AC269508D080B1E61ADCA68C40CD171E01B4AEF9A2C6A868879
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.SupplierStatusDTO;


public class SupplierStatusUpdateRequestDTO extends BaseSupplierRequestDTO{
       
    private SupplierStatusDTO supplierStatus;

    public SupplierStatusDTO getSupplierStatus() {
        return supplierStatus;
    }

    public void setSupplierStatus(SupplierStatusDTO supplierStatus) {
        this.supplierStatus = supplierStatus;
    }

    @Override
    public String toString() {
        return "SupplierStatusUpdateRequestDTO{" + "supplierStatus=" + supplierStatus + '}';
    }
    

}
