/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import java.util.List;


public class SupplierRecoveryList extends BaseDTO{

    private List<SupplierRecoveryDetails> supplierRecovery;

    public List<SupplierRecoveryDetails> getSupplierRecovery() {
        return supplierRecovery;
    }

    public void setSupplierRecovery(List<SupplierRecoveryDetails> supplierRecovery) {
        this.supplierRecovery = supplierRecovery;
    }
    
}
