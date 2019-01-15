// LINT_TAG D92D649E157C80A8E5816400782B6465EB3D76489A5A0F2A286379F9FE60EBB0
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
