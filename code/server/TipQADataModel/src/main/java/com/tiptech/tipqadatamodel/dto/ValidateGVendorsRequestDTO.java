// LINT_TAG 617C50598A2F75446BB815F736CDD3B1E3FDA0B5CCC71A6349C1EC037F76CAAB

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
