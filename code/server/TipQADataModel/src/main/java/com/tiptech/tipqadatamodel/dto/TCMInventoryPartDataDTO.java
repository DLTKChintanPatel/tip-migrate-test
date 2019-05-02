// LINT_TAG 39858F9318B7D271D7239B1D88DD77CCD4C54689914AEA2032692B865D695F70
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rafiul
 */
public class TCMInventoryPartDataDTO extends BaseRequestDTO {
    String partNumber;
    String supplier;

    public TCMInventoryPartDataDTO() {
    }

    public TCMInventoryPartDataDTO(String partNumber, String supplier) {
        this.partNumber = partNumber;
        this.supplier = supplier;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }
}
