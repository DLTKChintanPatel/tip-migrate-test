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
