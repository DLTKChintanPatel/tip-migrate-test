// LINT_TAG D26C9272F6E5EECA3095DBDAAA2F4DB712EE28F04CB0B7412ADBC9841D119F0F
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
