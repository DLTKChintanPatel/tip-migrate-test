// LINT_TAG DE2679C27C0601939BF8AE3A1437887C3419B7714B44BBD27A6C09F6C71644A2
package com.tiptech.tipqadatamodel.dto;

public class SupplierAddressResponseDTO extends BaseDTO {
    private SupplierAddressDTO supplierAddress;

    public void setSupplierAddress(SupplierAddressDTO supplierAddress) {
        this.supplierAddress = supplierAddress;
    }

    public SupplierAddressDTO getSupplierAddress(){
        return this.supplierAddress;
    }
}
