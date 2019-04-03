// LINT_TAG 833B5974F6373EA8E73C54B7BF7A30A7DB36C6F350E01919A0DB074019144611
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
