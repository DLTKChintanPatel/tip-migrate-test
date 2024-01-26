// LINT_TAG 5D5F2CE2B3DD7830FDD8E8D140470A1A1DBF09C836D499DB35BFB7FD3E855238

package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class ValidateGVendorsRequestDTO extends BaseRequestDTO{
    private List<String> supplierNumList;

    public List<String> getSupplierNumList() {
        return supplierNumList;
    }

    public void setSupplierNumList(List<String> supplierNumList) {
        this.supplierNumList = supplierNumList;
    }
}
