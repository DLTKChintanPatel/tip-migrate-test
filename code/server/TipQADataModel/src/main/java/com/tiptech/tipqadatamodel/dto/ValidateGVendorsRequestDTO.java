// LINT_TAG B57ED6CDFB34361968F6B95D870041582BF7CD8CA4DAB2FFC95CB2FA0F4551E3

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
