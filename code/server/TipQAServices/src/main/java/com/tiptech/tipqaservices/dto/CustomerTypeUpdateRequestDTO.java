// LINT_TAG E8EF4C189B3A6D83B22DE60C27BEA40E09DD7DF3063101BF5E419376885ADCBD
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
