// LINT_TAG 4462733FEEA7808A2B5F5023EB2A3792FB72BC82FD6BFD471ACE364E0B3EC3F2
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
