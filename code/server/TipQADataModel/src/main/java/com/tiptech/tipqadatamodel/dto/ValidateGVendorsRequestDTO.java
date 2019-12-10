// LINT_TAG 1C527900F039BAA7E2B4AAC04193BD3C2A21EAC376DA5C4F89E8F52BD58DD6EF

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
