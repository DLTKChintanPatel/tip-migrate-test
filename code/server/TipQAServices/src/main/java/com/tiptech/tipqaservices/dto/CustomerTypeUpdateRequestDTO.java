// LINT_TAG 28635CDA4EDD79502E093DFE3C199822503DCBB7F7AE0B253E9CFB91F24ABF3D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChCustomerType;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class CustomerTypeUpdateRequestDTO extends BaseRequestDTO{
    private ChCustomerType customerType;
    private boolean isNew;

    public void setCustomerType(ChCustomerType customerType) {
        this.customerType = customerType;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public ChCustomerType getCustomerType() {
        return customerType;
    }

    public boolean isIsNew() {
        return isNew;
    }
}
