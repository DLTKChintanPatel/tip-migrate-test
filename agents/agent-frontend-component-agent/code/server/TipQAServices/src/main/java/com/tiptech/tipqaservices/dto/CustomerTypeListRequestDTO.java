// LINT_TAG 747A9FE3DBD58FD58999C3B5E6C49A526ECD4999D8FEC1AF581DA804BADB890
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
