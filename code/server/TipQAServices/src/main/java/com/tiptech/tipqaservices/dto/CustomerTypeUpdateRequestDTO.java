// LINT_TAG AEEC53F5145F214A7B70CC5B383412934DBC0E896C5D91685A0F2316ABAAB5AF
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChCustomerType;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class CustomerTypeUpdateRequestDTO extends BaseRequestDTO{
    private ChCustomerType customerType;
    private boolean isNew;
    private boolean isReactivating;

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

    public boolean isIsReactivating() { return isReactivating;}

    public void setIsReactivating(boolean reactivating) { isReactivating = reactivating;}
}
