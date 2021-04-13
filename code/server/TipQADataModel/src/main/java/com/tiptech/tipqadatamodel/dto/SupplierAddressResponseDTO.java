// LINT_TAG 363BC605E019A07E4E9D7FFE78C738690B5EC401FCA48BF7AD75D47EAB431685
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class SupplierAddressResponseDTO extends BaseDTO {
    private List<SupplierAddressDTO> supplierAddressList;

    public void setSupplierAddressList(List<SupplierAddressDTO> supplierAddressList){
        this.supplierAddressList = supplierAddressList;
    }

    public List<SupplierAddressDTO> getSupplierAddressList(){
        return this.supplierAddressList;
    }
}
