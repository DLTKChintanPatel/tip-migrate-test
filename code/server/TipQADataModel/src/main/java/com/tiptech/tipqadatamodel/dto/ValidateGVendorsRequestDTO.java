// LINT_TAG 50930D4E55BED1267519B22B50BE33B81CE4E42E078052DF84AF2F34A0CFEF89

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GVendor;
import java.util.List;

public class ValidateGVendorsRequestDTO extends BaseRequestDTO{
    private List<GVendor> supplierList;

    public List<GVendor> getSupplierList() {
        return supplierList;
    }

    public void setSupplierList(List<GVendor> supplierList) {
        this.supplierList = supplierList;
    }
}
