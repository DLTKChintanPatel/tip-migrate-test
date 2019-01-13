// LINT_TAG B9C455C5FE25FF694007C8C3BC0BF963F164897E92AD44AB3EEBC10F1B3CB582
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class CustomerTypeListRequestDTO extends BaseRequestDTO{
    private String customerType;
    private String customerTypeDesc;

    public void setCustomerType(String customerType) {
        this.customerType = customerType;
    }

    public void setCustomerTypeDesc(String customerTypeDesc) {
        this.customerTypeDesc = customerTypeDesc;
    }

    public String getCustomerType() {
        return customerType;
    }

    public String getCustomerTypeDesc() {
        return customerTypeDesc;
    }
}
