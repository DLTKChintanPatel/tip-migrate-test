// LINT_TAG 1B51EB49B795AAF21260651730D6F974809FDF8920B7FE580931EE674A357864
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
