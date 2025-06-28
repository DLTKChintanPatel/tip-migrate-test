// LINT_TAG 75F41DD5A641EDCA0AE08419CEB4E593B9773FCFEFA743060BB68360F8202555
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
