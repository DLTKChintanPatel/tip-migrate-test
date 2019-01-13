// LINT_TAG D3BA2C4B5E71958DF6FBB4D29643A077A39F9FEA697894E865D6B6398A3897E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChCustomerType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class CustomerTypeUpdateResponseDTO extends BaseDTO{
    private ChCustomerType customerType;

    public void setCustomerType(ChCustomerType customerType) {
        this.customerType = customerType;
    }

    public ChCustomerType getCustomerType() {
        return customerType;
    }
}
