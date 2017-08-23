/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author mob
 */
public class SupplierRIDeliveryResponseListDTO extends BaseDTO {
    private List<SupplierRIDeliveryResponseDTO> supplierReceivingList;

    public List<SupplierRIDeliveryResponseDTO> getLocationCodes() {
        return supplierReceivingList;
    }

    public void setLocationCodes(List<SupplierRIDeliveryResponseDTO> supplierReceivingList) {
        this.supplierReceivingList = supplierReceivingList;
    }
    
    
}
