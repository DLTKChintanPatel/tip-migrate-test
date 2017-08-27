/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SupplierRIDelivery;
import java.util.List;

/**
 *
 * @author mob
 */
public class SupplierRIDeliveryResponseListDTO extends BaseDTO {
    private List<SupplierRIDelivery> supplierReceivingList;

    public List<SupplierRIDelivery> getLocationCodes() {
        return supplierReceivingList;
    }

    public void setLocationCodes(List<SupplierRIDelivery> supplierReceivingList) {
        this.supplierReceivingList = supplierReceivingList;
    }
    
}
