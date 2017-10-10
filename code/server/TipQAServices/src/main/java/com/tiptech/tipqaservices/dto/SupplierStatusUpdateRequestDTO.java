/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SrStatChange;


public class SupplierStatusUpdateRequestDTO extends BaseSupplierRequestDTO{
       
    private SrStatChange supplierStatus;

    public SrStatChange getSupplierStatus() {
        return supplierStatus;
    }

    public void setSupplierStatus(SrStatChange supplierStatus) {
        this.supplierStatus = supplierStatus;
    }

}
